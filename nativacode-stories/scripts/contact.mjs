#!/usr/bin/env node
// Gera folhas de contato (miniaturas) dos PNGs exportados para revisão rápida: exports/_revisao/
// node scripts/contact.mjs [diaInicial] [diaFinal] [porFolha]
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT, startStatic } from './lib/static.mjs';
import { FILES, pad } from './lib/exporter.mjs';

const [a = 1, b = 30, per = 2] = process.argv.slice(2).map(Number);
const { srv, port } = await startStatic(0);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 2000, height: 700 } });
await mkdir(join(ROOT, 'exports/_revisao'), { recursive: true });
for (let d = a; d <= b; d += per) {
  const dias = Array.from({ length: per }, (_, i) => d + i).filter((x) => x <= b);
  const imgs = dias.flatMap((x) => FILES.map((f) => `<figure><img src="http://127.0.0.1:${port}/exports/dia-${pad(x)}/${f}?${Date.now()}"><figcaption>D${pad(x)} · ${f.slice(0, 2)}</figcaption></figure>`)).join('');
  await page.setContent(`<style>body{margin:0;background:#000;display:flex;gap:10px;padding:10px;font:14px monospace;color:#888}figure{margin:0}img{width:320px;display:block}</style>${imgs}`);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete));
  const out = join(ROOT, `exports/_revisao/dias-${pad(dias[0])}-${pad(dias.at(-1))}.png`);
  await page.screenshot({ path: out, fullPage: true });
  console.log(out);
}
await browser.close(); srv.close();
