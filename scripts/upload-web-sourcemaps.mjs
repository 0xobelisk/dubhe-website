#!/usr/bin/env node

import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const webDir = path.join(rootDir, 'apps', 'web');
const stripOnly = process.argv.includes('--strip-only');
const sentinelUploadUrl = (
  process.env.OBELISK_SENTINEL_UPLOAD_URL ||
  'https://ops.obelisk.build/api/sentinel/sourcemaps/upload'
).trim();
const sentinelUploadToken = (
  process.env.OBELISK_SENTINEL_UPLOAD_TOKEN || ''
).trim();
const sentinelApp = (
  process.env.OBELISK_SENTINEL_APP || 'dubhe-site'
).trim();

function resolveReleaseCommit() {
  const fromEnv = (
    process.env.NEXT_PUBLIC_COMMIT_SHA ||
    process.env.NEXT_PUBLIC_GITHUB_SHA ||
    process.env.GITHUB_SHA ||
    process.env.CF_PAGES_COMMIT_SHA ||
    process.env.VERCEL_GIT_COMMIT_SHA ||
    ''
  )
    .trim()
    .toLowerCase();
  if (fromEnv) return fromEnv;
  try {
    return execSync('git rev-parse HEAD', {
      cwd: rootDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .trim()
      .toLowerCase();
  } catch {
    return '';
  }
}

function walkFiles(dir, predicate, result = []) {
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, predicate, result);
      continue;
    }
    if (predicate(fullPath)) {
      result.push(fullPath);
    }
  }
  return result;
}

const uploadRoots = [
  { dir: path.join(webDir, '.next', 'static'), prefix: '_next/static/' },
  { dir: path.join(webDir, 'out', '_next', 'static'), prefix: '_next/static/' },
  { dir: path.join(webDir, 'dist', 'client'), prefix: '' },
];

const stripDirs = [
  path.join(webDir, '.next', 'static'),
  path.join(webDir, 'out'),
  path.join(webDir, 'dist', 'client'),
  path.join(webDir, 'public'),
];

function removeFiles(dir, extension) {
  const files = walkFiles(dir, (filePath) => filePath.endsWith(extension));
  for (const filePath of files) {
    fs.unlinkSync(filePath);
  }
  return files.length;
}

function stripSourceMappingUrlComments(dir, extensions) {
  const files = walkFiles(dir, (filePath) =>
    extensions.some((extension) => filePath.endsWith(extension)),
  );
  let changed = 0;
  for (const filePath of files) {
    const source = fs.readFileSync(filePath, 'utf8');
    const next = source
      .replace(/\n\/\/# sourceMappingURL=.*$/gm, '')
      .replace(/\n\/\*# sourceMappingURL=.*?\*\/$/gm, '')
      .replace(/\/\/# sourceMappingURL=.*$/gm, '')
      .replace(/\/\*# sourceMappingURL=.*?\*\//gm, '');
    if (next !== source) {
      fs.writeFileSync(filePath, next);
      changed += 1;
    }
  }
  return changed;
}

function stripPublicSourceMaps() {
  let removedMaps = 0;
  let strippedAssets = 0;
  for (const dir of stripDirs) {
    removedMaps += removeFiles(dir, '.map');
    strippedAssets += stripSourceMappingUrlComments(dir, ['.js', '.css']);
  }
  console.log(
    JSON.stringify({
      app: sentinelApp,
      stripOnly,
      removedMaps,
      strippedAssets,
    }),
  );
}

const discovered = [];
const seenAssetPaths = new Set();
for (const target of uploadRoots) {
  const files = walkFiles(target.dir, (filePath) =>
    filePath.endsWith('.js.map'),
  );
  for (const filePath of files) {
    const rel = path.relative(target.dir, filePath).replace(/\\/g, '/');
    const assetPath = `${target.prefix}${rel}`;
    if (seenAssetPaths.has(assetPath)) continue;
    seenAssetPaths.add(assetPath);
    discovered.push({ filePath, assetPath });
  }
}

const releaseCommit = resolveReleaseCommit();

try {
  if (!stripOnly) {
    if (!sentinelUploadToken) {
      console.log(
        '[sourcemaps] OBELISK_SENTINEL_UPLOAD_TOKEN not set; skipping private R2 upload and stripping public maps',
      );
    } else if (!releaseCommit) {
      throw new Error(
        '[sourcemaps] release commit SHA is required when OBELISK_SENTINEL_UPLOAD_TOKEN is set',
      );
    } else if (discovered.length === 0) {
      console.log(
        '[sourcemaps] no .js.map files found to upload; continuing with strip pass',
      );
    } else {
      console.log(
        '[sourcemaps] uploading private browser sourcemaps to Obelisk Sentinel R2',
      );
      console.log(
        JSON.stringify(
          {
            app: sentinelApp,
            commit: releaseCommit,
            endpoint: sentinelUploadUrl,
            files: discovered.length,
          },
          null,
          2,
        ),
      );

      const concurrency = 8;
      let cursor = 0;
      let uploadedCount = 0;

      const uploadOne = async ({ filePath, assetPath }) => {
        const qs = new URLSearchParams({
          app: sentinelApp,
          commit: releaseCommit,
          assetPath,
        });
        const content = fs.readFileSync(filePath, 'utf8');
        const res = await fetch(`${sentinelUploadUrl}?${qs.toString()}`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${sentinelUploadToken}`,
            'Content-Type': 'application/json; charset=utf-8',
          },
          body: content,
        });
        if (!res.ok) {
          const body = await res.text().catch(() => '');
          throw new Error(
            `Upload failed (${res.status}) for ${assetPath}: ${body.slice(0, 200)}`,
          );
        }
        uploadedCount += 1;
      };

      const workers = Array.from(
        { length: Math.min(concurrency, discovered.length) },
        async () => {
          while (cursor < discovered.length) {
            const idx = cursor;
            cursor += 1;
            await uploadOne(discovered[idx]);
          }
        },
      );
      await Promise.all(workers);
      console.log(
        `[sourcemaps] uploaded ${uploadedCount}/${discovered.length} private sourcemaps to Obelisk Sentinel R2`,
      );
    }
  }
} finally {
  stripPublicSourceMaps();
}
