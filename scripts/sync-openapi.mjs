import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';

const source = resolve(import.meta.dirname, '../../pvbiz_installer_express/openapi.public.json');
const target = resolve(import.meta.dirname, '../src/data/openapi.public.json');

const fresh = readFileSync(source);

if (process.argv.includes('--check')) {
  let current;
  try {
    current = readFileSync(target);
  } catch {
    process.stderr.write('src/data/openapi.public.json is missing: run `npm run openapi:sync`.\n');
    process.exit(1);
  }
  if (!current.equals(fresh)) {
    process.stderr.write('src/data/openapi.public.json is stale: run `npm run openapi:sync`.\n');
    process.exit(1);
  }
  process.stdout.write('openapi.public.json is up to date.\n');
} else {
  writeFileSync(target, fresh);
  process.stdout.write('Copied openapi.public.json to src/data/.\n');
}
