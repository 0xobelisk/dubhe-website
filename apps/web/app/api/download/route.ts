import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { handleDownload, type ReadPublicAsset } from '../../../lib/mediakit/download';

const readPublicAsset: ReadPublicAsset = async (segments, method) => {
  const filePath = join(process.cwd(), 'public', ...segments);
  try {
    if (method === 'HEAD') {
      return (await stat(filePath)).isFile() ? new Response(null) : null;
    }
    return new Response(Uint8Array.from(await readFile(filePath)));
  } catch (error) {
    const { code } = error as NodeJS.ErrnoException;
    if (code === 'ENOENT' || code === 'ENOTDIR' || code === 'EISDIR') return null;
    throw error;
  }
};

export function GET(request: Request) {
  return handleDownload(request, readPublicAsset);
}

export function HEAD(request: Request) {
  return handleDownload(request, readPublicAsset);
}
