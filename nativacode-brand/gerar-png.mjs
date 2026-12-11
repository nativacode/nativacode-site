#!/usr/bin/env node
// Gera PNGs (fundo transparente) de todos os SVGs do kit de marca em nativacode-brand/png/.
// Uso: node nativacode-brand/gerar-png.mjs
// Lado maior de cada PNG: 2048px (ícones: 1024px). Usa o Chrome instalado no Mac.

import { readdirSync, readFileSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const AQUI = dirname(fileURLToPath(import.meta.url));
const SAIDA = join(AQUI, 'png');
const require = createRequire(join(AQUI, '..', 'nativacode-stories', 'package.json'));
const { chromium } = require('playwright-core');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const PULAR = new Set(['png', '10-instagram', '11-whatsapp']);
const svgs = [];
for (const pasta of readdirSync(AQUI).sort()) {
    const dir = join(AQUI, pasta);
    if (PULAR.has(pasta) || !statSync(dir).isDirectory()) continue;
    for (const f of readdirSync(dir).sort()) if (f.endsWith('.svg')) svgs.push(join(dir, f));
}

const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage();
for (const arq of svgs) {
    const svg = readFileSync(arq, 'utf8');
    const [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].trim().split(/[\s,]+/).map(Number);
    const lado = arq.includes('06-icones') ? 1024 : 2048;
    const k = lado / Math.max(w, h);
    const W = Math.round(w * k), H = Math.round(h * k);
    const svgDim = svg.replace(/<svg([^>]*?)\swidth="[^"]*"\s+height="[^"]*"/, '<svg$1').replace('<svg', `<svg width="${W}" height="${H}"`);
    await page.setViewportSize({ width: W, height: H });
    await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent">${svgDim}</body></html>`);
    const destino = join(SAIDA, relative(AQUI, arq)).replace(/\.svg$/, '.png');
    mkdirSync(dirname(destino), { recursive: true });
    await page.locator('svg').first().screenshot({ path: destino, omitBackground: true });
    console.log(`✓ ${relative(AQUI, destino)}  ${W}×${H}`);
}
await browser.close();
