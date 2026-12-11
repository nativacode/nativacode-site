// Monta o canvas 1080x1920 de uma story a partir dos dados e ajusta os textos para não cortar.
import { TEMPLATES } from '../templates/index.js';
import { brandBar, zone } from './core.js';

export async function checkAssets(stories) {
  const srcs = new Set();
  for (const s of stories) for (const k of ['image', 'image2']) if (s[k]) srcs.add(s[k]);
  const ok = new Set();
  await Promise.all([...srcs].map(async (src) => {
    try { const r = await fetch(src, { method: 'HEAD', cache: 'no-store' }); if (r.ok) ok.add(src); } catch {}
  }));
  return ok;
}

export function renderStory(s, { assets = new Set(), guides = false } = {}) {
  const tpl = TEMPLATES[s.template];
  if (!tpl) throw new Error(`Template desconhecido: ${s.template}`);
  const ctx = { assetOk: (src) => assets.has(src), zone: (i, o) => zone(i, o) };
  const out = tpl(s, ctx);
  const theme = s.theme || 'dark';
  const bg = s.bg || 'plain';
  return `<div class="story theme-${theme} bg-${bg} tpl-${s.template} ${guides ? 'show-guides' : ''}" data-id="${s.id}">
    <div class="bg"></div>${out.deco || ''}
    ${s.hideBrand ? '' : brandBar(s.kicker)}
    <main class="frame">${out.html}</main>
    <div class="safe-guide top"></div><div class="safe-guide bottom"></div>
  </div>`;
}

// Reduz a fonte de cada .fit até caber em data-max. Se o quadro ainda estourar,
// reduz ilustrações primeiro e os títulos no máximo até 72% do tamanho original.
export function fitText(root) {
  const fits = [...root.querySelectorAll('.fit')];
  for (const el of fits) {
    const max = +el.dataset.max || Infinity;
    let fs = parseFloat(getComputedStyle(el).fontSize);
    el.dataset.fs0 = fs;
    let guard = 0;
    while ((el.scrollHeight > max || el.scrollWidth > el.clientWidth + 1) && fs > 32 && guard++ < 80) { fs -= 2; el.style.fontSize = fs + 'px'; }
  }
  const frame = root.querySelector('.frame');
  const over = () => frame && contentBottom(frame) > frame.getBoundingClientRect().bottom + 1;
  const arts = [...root.querySelectorAll('.frame .art')];
  let guard = 0;
  while (over() && arts.length && guard++ < 25) for (const a of arts) { const w = a.getBoundingClientRect().width; a.style.width = (w * 0.95) + 'px'; a.style.alignSelf = 'center'; }
  guard = 0;
  while (over() && guard++ < 30) {
    for (const el of fits) { const fs = parseFloat(getComputedStyle(el).fontSize); if (fs > Math.max(34, el.dataset.fs0 * 0.72)) el.style.fontSize = (fs * 0.97) + 'px'; }
  }
}

// Fundo real do conteúdo (ignora elementos decorativos que podem vazar de propósito).
export function contentBottom(frame) {
  let max = 0;
  for (const e of frame.querySelectorAll('h1,h2,h3,p,li,b,.card,.izone,.art,.chip,.tag')) {
    if (e.closest('.phone, .dv-phone, .ft-phone, .dvs-stage, .izone-guide')) continue;
    const r = e.getBoundingClientRect();
    if (r.height) max = Math.max(max, r.bottom);
  }
  return max;
}
