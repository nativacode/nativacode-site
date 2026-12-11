// Componentes base: texto rico, marca, tags, zonas de interação, mídias e mockups.
import { icon } from './icons.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// *trecho* vira destaque em ciano; quebras de linha viram <br>.
export const rich = (s) => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');

export const SYMBOL = `<svg viewBox="8 6 49 50" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor"><rect x="8" y="10" width="14" height="46" rx="3"/><path d="M8 13 Q8 10 11 10 H19 Q22 10 24 13 L56 53 Q57 56 54 56 H45 Q42 56 40 53 Z"/><rect x="42" y="26" width="14" height="30" rx="3"/></g><path d="M42 23 C42 14 47 8 57 6 C58 15 53 21 42 23 Z" fill="var(--accent)"/></svg>`;
export const SYMBOL_OUTLINE = `<svg viewBox="6 4 53 54" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width=".5"><rect x="8" y="10" width="14" height="46" rx="3"/><path d="M8 13 Q8 10 11 10 H19 Q22 10 24 13 L56 53 Q57 56 54 56 H45 Q42 56 40 53 Z"/><rect x="42" y="26" width="14" height="30" rx="3"/><path d="M42 23 C42 14 47 8 57 6 C58 15 53 21 42 23 Z"/></svg>`;

export const brandBar = (kicker) => `<header class="brandbar"><img class="logo" src="assets/brand/logo.svg" alt="NativaCode">${kicker ? `<span class="kicker">${esc(kicker)}</span>` : ''}</header>`;

export const foot = (left = 'nativacode.com.br', right = '') => `<div class="foot"><span>${esc(left)}</span><span>${esc(right)}</span></div>`;

export const tag = (text, variant = '') => `<span class="tag ${variant}">${esc(text)}</span>`;

export const watermark = ({ top, left, right, bottom, width = 900, outline = true } = {}) => {
  const pos = [top != null && `top:${top}px`, left != null && `left:${left}px`, right != null && `right:${right}px`, bottom != null && `bottom:${bottom}px`].filter(Boolean).join(';');
  return `<div class="watermark" style="${pos};width:${width}px">${outline ? SYMBOL_OUTLINE : SYMBOL}</div>`;
};

const ZONE_H = { enquete: 300, perguntas: 430, link: 190 };
const ZONE_LABEL = {
  enquete: 'Espaço reservado · figurinha de ENQUETE',
  perguntas: 'Espaço reservado · CAIXA DE PERGUNTAS',
  link: 'Espaço reservado · figurinha de LINK (WhatsApp)',
};

// Zona vazia no PNG final; a guia amarela aparece só no painel (?guides=1).
export function zone(interaction, { height, cue } = {}) {
  if (!interaction) return '';
  const h = height || ZONE_H[interaction.type] || 260;
  const detail = interaction.type === 'enquete' && interaction.options ? `<br>${interaction.options.map(esc).join('  ·  ')}` : '';
  const cueHtml = cue === false ? '' : `<div class="izone-cue">${esc(cue || interaction.cue || defaultCue(interaction.type))}</div>`;
  return `${cueHtml}<div class="izone" data-zone="${interaction.type}" style="height:${h}px"><div class="izone-guide">${ZONE_LABEL[interaction.type] || 'Espaço reservado'}${detail}</div></div>`;
}
const defaultCue = (t) => ({ enquete: 'Vote aqui', perguntas: 'Responda aqui', link: 'Fale com a gente' }[t] || '');

export function placeholder(label, hint, ic = 'image') {
  return `<div class="placeholder" data-placeholder="${esc(label)}">${icon(ic)}<b>${esc(label)}</b>${hint ? `<span>${esc(hint)}</span>` : ''}</div>`;
}

// Imagem real quando houver; caso contrário, espaço reservado identificado.
export function media(src, label, hint, ctx) {
  if (src && ctx.assetOk(src)) return `<img class="media" src="${esc(src)}" alt="">`;
  return placeholder(label, hint || (src ? `Salvar em src/${src}` : ''));
}

export function phone(src, { width = 470, label = 'Captura real do sistema', ctx } = {}) {
  const h = Math.round(width * 2.07);
  const inner = src && ctx.assetOk(src) ? `<img src="${esc(src)}" alt="">` : placeholder(label, src ? `Salvar em src/${src}` : '', 'phone');
  return `<div class="phone" style="width:${width}px;height:${h}px"><div class="screen">${inner}</div></div>`;
}

export function laptop(src, { width = 760, ctx } = {}) {
  const inner = src && ctx.assetOk(src) ? `<img class="media" src="${esc(src)}" alt="">` : `<div class="brand-screen"><img src="assets/brand/simbolo.svg" alt=""></div>`;
  return `<div class="laptop" style="width:${width}px"><div class="lid"><div class="screen">${inner}</div></div><div class="base"></div></div>`;
}

export function ilist(items, { ic = 'check', dim = false } = {}) {
  return `<ul class="ilist ${dim ? 'dim' : ''}">${items.map((it) => {
    const [txt, ico] = Array.isArray(it) ? it : [it, ic];
    return `<li>${icon(ico)}<span>${rich(txt)}</span></li>`;
  }).join('')}</ul>`;
}

export { icon };
