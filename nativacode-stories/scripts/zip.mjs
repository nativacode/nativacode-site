#!/usr/bin/env node
// Gera exports/nativacode-stories-completo.zip (ou de um dia: npm run zip -- --dia 5)
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT } from './lib/static.mjs';
import { buildZip } from './lib/zip.mjs';
import { pad } from './lib/exporter.mjs';

const i = process.argv.indexOf('--dia');
const dias = i > 0 ? [Number(process.argv[i + 1])] : Array.from({ length: 30 }, (_, k) => k + 1);
const { buf, missing } = await buildZip(dias, { withDocs: i < 0 });
const name = i > 0 ? `nativacode-stories-dia-${pad(dias[0])}.zip` : 'nativacode-stories-completo.zip';
await writeFile(join(ROOT, 'exports', name), buf);
if (missing.length) console.warn(`⚠ ${missing.length} PNG(s) faltando — rode npm run exportar antes.`);
console.log(`✓ exports/${name} (${(buf.length / 1048576).toFixed(1)} MB)`);
