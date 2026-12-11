#!/usr/bin/env node
// Painel local: npm run painel → http://localhost:4400
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT, serveFile, startStatic } from './lib/static.mjs';
import { exportStories, pad } from './lib/exporter.mjs';
import { buildZip } from './lib/zip.mjs';

const PORT = Number(process.env.PORT || 4400);
const OVR = join(ROOT, 'src/data/overrides.json');
const body = (req) => new Promise((r) => { let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => r(b ? JSON.parse(b) : {})); });
const json = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
let base;

async function api(req, res, url) {
  try {
    if (url.pathname === '/api/overrides' && req.method === 'POST') {
      // { id: fields | null } — null remove a edição
      const patch = await body(req);
      const cur = JSON.parse(await readFile(OVR, 'utf8').catch(() => '{}'));
      for (const [id, f] of Object.entries(patch)) { if (f) cur[id] = f; else delete cur[id]; }
      await writeFile(OVR, JSON.stringify(cur, null, 2) + '\n');
      return json(res, 200, { ok: true, overrides: cur });
    }
    if (url.pathname === '/api/export' && req.method === 'POST') {
      // { items: [{dia, s}] } → regrava os PNGs em exports/ usando overrides.json
      const { items } = await body(req);
      await exportStories(items, { baseUrl: base });
      return json(res, 200, { ok: true, count: items.length });
    }
    if (url.pathname === '/api/render' && req.method === 'POST') {
      // { dia, s, id, fields } → PNG com textos ainda não salvos (rascunho)
      const { dia, s, id, fields } = await body(req);
      const [r] = await exportStories([{ dia, s }], { baseUrl: base, buffers: true, drafts: fields ? { [id]: fields } : undefined });
      res.writeHead(200, { 'Content-Type': 'image/png', 'Content-Disposition': `attachment; filename="dia-${pad(dia)}-story-${s}.png"` });
      return res.end(r.buf);
    }
    if (url.pathname === '/api/zip') {
      const dia = url.searchParams.get('dia');
      const dias = dia ? [Number(dia)] : Array.from({ length: 30 }, (_, k) => k + 1);
      const { buf, missing } = await buildZip(dias, { withDocs: !dia });
      const name = dia ? `nativacode-stories-dia-${pad(dia)}.zip` : 'nativacode-stories-completo.zip';
      res.writeHead(200, { 'Content-Type': 'application/zip', 'Content-Disposition': `attachment; filename="${name}"`, 'X-Missing': String(missing.length) });
      return res.end(buf);
    }
    json(res, 404, { error: 'rota desconhecida' });
  } catch (e) { console.error(e); json(res, 500, { error: e.message }); }
}

const { port } = await startStatic(PORT, (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname.startsWith('/api/')) return api(req, res, url);
  return serveFile(req, res);
});
base = `http://127.0.0.1:${port}`;
console.log(`\n  Painel NativaCode Stories → http://localhost:${port}\n`);
