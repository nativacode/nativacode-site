#!/usr/bin/env node
// Controle de qualidade: renderiza os 90 stories e verifica
//  - conteúdo dentro das margens seguras (topo 250 px, base 340 px, laterais 60 px)
//  - nenhum texto estourando a largura
//  - fonte mínima de 24 px em textos
//  - títulos não reduzidos abaixo do tamanho de leitura
//  - PNGs exportados com 1080 x 1920
//  - espaços reservados para imagens reais
import { chromium } from 'playwright-core';
import { readFileSync, existsSync } from 'node:fs';
import { ROOT, startStatic } from './lib/static.mjs';
import { loadData, allItems, outPath } from './lib/exporter.mjs';

const data = await loadData();
const { srv, port } = await startStatic(0);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const problems = [], placeholders = [];
for (const { dia, s } of allItems(data)) {
  await page.goto(`http://127.0.0.1:${port}/src/story.html?dia=${dia}&s=${s}`);
  await page.waitForFunction(() => window.__ready === true);
  const r = await page.evaluate(() => {
    const out = [];
    const frame = document.querySelector('.frame');
    for (const e of frame.querySelectorAll('h1,h2,h3,p,li,b,.izone,.chip,.tag')) {
      if (e.closest('.phone, .dv-phone, .ft-phone, .dvs-stage, .izone-guide, .placeholder')) continue;
      const b = e.getBoundingClientRect();
      if (!b.height) continue;
      const fs = parseFloat(getComputedStyle(e).fontSize);
      if (b.bottom > 1920 - 340 + 2) out.push(`abaixo da margem segura (${Math.round(b.bottom)}px): "${e.textContent.trim().slice(0, 40)}"`);
      if (b.top < 250) out.push(`acima da margem segura: "${e.textContent.trim().slice(0, 40)}"`);
      if (b.left < 56 || b.right > 1024) out.push(`fora da margem lateral: "${e.textContent.trim().slice(0, 40)}"`);
      if (e.textContent.trim() && fs < 24) out.push(`fonte pequena (${fs}px): "${e.textContent.trim().slice(0, 40)}"`);
      if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display === 'block') out.push(`texto estourando a largura: "${e.textContent.trim().slice(0, 40)}"`);
    }
    for (const e of document.querySelectorAll('.fit')) if (parseFloat(e.style.fontSize || 999) < 40) out.push(`título reduzido para ${e.style.fontSize}`);
    const ph = [...document.querySelectorAll('[data-placeholder]')].map((e) => e.dataset.placeholder);
    return { out: [...new Set(out)], ph };
  });
  const id = `dia ${String(dia).padStart(2, '0')} · story ${s}`;
  r.out.forEach((m) => problems.push(`${id}: ${m}`));
  r.ph.forEach((m) => placeholders.push(`${id}: ${m}`));
  const png = outPath(dia, s);
  if (!existsSync(png)) problems.push(`${id}: PNG não exportado`);
  else { const b = readFileSync(png); const w = b.readUInt32BE(16), h = b.readUInt32BE(20); if (w !== 1080 || h !== 1920) problems.push(`${id}: PNG com ${w}x${h}`); }
}
await browser.close(); srv.close();
console.log(`Stories verificados: ${allItems(data).length}`);
console.log(problems.length ? `\n⚠ Problemas (${problems.length}):\n- ${problems.join('\n- ')}` : '\n✓ Nenhum problema de margem, corte, fonte ou resolução.');
console.log(placeholders.length ? `\n◻ Precisam de imagem real (${placeholders.length}):\n- ${placeholders.join('\n- ')}` : '');
process.exitCode = problems.length ? 1 : 0;
