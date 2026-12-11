// Exporta stories em PNG 1080x1920 com Playwright usando o Google Chrome instalado (ou Chromium do Playwright).
import { chromium } from 'playwright-core';
import { mkdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, startStatic } from './static.mjs';

export const FILES = ['01-atencao.png', '02-desenvolvimento.png', '03-interacao.png'];
export const pad = (n) => String(n).padStart(2, '0');
export const outPath = (dia, s) => join(ROOT, 'exports', `dia-${pad(dia)}`, FILES[s - 1]);

export async function loadData() {
  return JSON.parse(await readFile(join(ROOT, 'src/data/campanha.json'), 'utf8'));
}

async function launch() {
  const tries = [{ channel: 'chrome' }, {}, { executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' }];
  let err;
  for (const o of tries) { try { return await chromium.launch(o); } catch (e) { err = e; } }
  throw new Error('Não encontrei um navegador. Instale o Google Chrome ou rode: npx playwright install chromium\n' + err.message);
}

// items: [{dia, s}] ; opts.baseUrl para reaproveitar um servidor já aberto; opts.drafts = overrides extras
export async function exportStories(items, { baseUrl, onProgress, buffers = false, drafts } = {}) {
  let server;
  if (!baseUrl) { server = await startStatic(0); baseUrl = `http://127.0.0.1:${server.port}`; }
  const browser = await launch();
  const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  if (drafts) await ctx.addInitScript((d) => localStorage.setItem('nc-stories-drafts', d), JSON.stringify(drafts));
  const page = await ctx.newPage();
  const results = [];
  try {
    for (const [i, { dia, s }] of items.entries()) {
      await page.goto(`${baseUrl}/src/story.html?dia=${dia}&s=${s}${drafts ? '&draft=1' : ''}`);
      await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
      const el = await page.$('.story');
      const opts = { type: 'png' };
      if (!buffers) { await mkdir(join(ROOT, 'exports', `dia-${pad(dia)}`), { recursive: true }); opts.path = outPath(dia, s); }
      const buf = await el.screenshot(opts);
      results.push({ dia, s, buf, path: opts.path });
      onProgress?.(i + 1, items.length, dia, s);
    }
  } finally {
    await browser.close();
    server?.srv.close();
  }
  return results;
}

export const allItems = (data) => data.dias.flatMap((d) => [1, 2, 3].map((s) => ({ dia: d.dia, s })));
export const exists = (p) => existsSync(p);
