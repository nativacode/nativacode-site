// Monta ZIPs a partir dos PNGs exportados.
import JSZip from 'jszip';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './static.mjs';
import { FILES, pad } from './exporter.mjs';

export async function buildZip(dias, { withDocs = false } = {}) {
  const zip = new JSZip();
  const missing = [];
  for (const d of dias) {
    for (const f of FILES) {
      const p = join(ROOT, 'exports', `dia-${pad(d)}`, f);
      if (existsSync(p)) zip.file(`dia-${pad(d)}/${f}`, await readFile(p)); else missing.push(`dia-${pad(d)}/${f}`);
    }
  }
  if (withDocs) for (const f of ['calendario-editorial.md', 'calendario-editorial.json', 'README.md']) {
    const p = join(ROOT, f); if (existsSync(p)) zip.file(f, await readFile(p));
  }
  return { buf: await zip.generateAsync({ type: 'nodebuffer', compression: 'STORE' }), missing };
}
