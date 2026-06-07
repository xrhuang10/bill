#!/usr/bin/env node
/**
 * Lightweight website checks — mirrors the BILL_FILES list in index.html
 * so CI catches missing or renamed source files before deploy.
 */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const siteRoot = dirname(root);
const indexHtml = join(siteRoot, 'index.html');

const html = readFileSync(indexHtml, 'utf8');
const match = html.match(/const BILL_FILES = \[([\s\S]*?)\];/);
if (!match) {
  console.error('lint: could not find BILL_FILES in index.html');
  process.exit(1);
}

const files = [...match[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const missing = files.filter((f) => !existsSync(join(siteRoot, f)));

if (missing.length) {
  console.error('lint: index.html references missing files:');
  for (const f of missing) console.error('  -', f);
  process.exit(1);
}

console.log(`lint: ${files.length} source files referenced in index.html — ok`);
