import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { routing } from '../i18n/routing.ts';

const directory = join(import.meta.dirname, '../messages');
const catalogFiles = new Set(readdirSync(directory).filter(file => file.endsWith('.json')));
const read = (file) => JSON.parse(readFileSync(join(directory, file), 'utf8'));
const leaves = (value, prefix = []) => value && typeof value === 'object'
  ? Object.entries(value).flatMap(([key, child]) => leaves(child, [...prefix, key]))
  : [[prefix.join('.'), value]];
const argumentsIn = (message) => [...new Set(Array.from(
  message.matchAll(/\{\s*([A-Za-z_][A-Za-z0-9_]*)(?=\s*[,}])/g), (match) => match[1],
))].sort().join(', ');

const reference = new Map(leaves(read('en.json')));
const findings = [];
for (const locale of routing.locales) {
  const file = locale + '.json';
  if (!catalogFiles.delete(file)) {
    findings.push('Missing catalog ' + file);
    continue;
  }
  const messages = new Map(leaves(read(file)));
  for (const [key, source] of reference) {
    const value = messages.get(key);
    if (typeof source !== typeof value || (typeof source === 'string' && source.trim() && !value.trim())) {
      findings.push(locale + ' missing or invalid message ' + key);
    } else if (typeof source === 'string' && argumentsIn(source) !== argumentsIn(value)) {
      findings.push(locale + ' changed interpolation arguments for ' + key);
    }
    messages.delete(key);
  }
  for (const key of messages.keys()) findings.push(locale + ' has unknown message ' + key);
}
for (const file of catalogFiles) findings.push('Catalog has no corresponding route: ' + file);
if (findings.length) {
  for (const finding of findings) console.error(finding);
  process.exitCode = 1;
} else {
  console.log('Validated ' + routing.locales.length + ' language catalogs and interpolation arguments.');
}
