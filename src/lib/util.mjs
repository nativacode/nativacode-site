// Utilitários de template. Sem dependências: o gerador roda com `node` puro.

import { site } from '../data/site.mjs';

/** Escapa texto para HTML e atributos. */
export const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Remove tags (para meta tags, JSON-LD e mensagens de WhatsApp montadas a partir de texto com HTML). */
export const texto = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/&nbsp;|&#8209;/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * Template literal que aceita arrays e ignora false/null/undefined.
 * Os valores entram como HTML: o conteúdo de src/data é escrito por nós.
 * Para texto vindo de fora, use esc().
 */
export const html = (strings, ...vals) => strings.reduce((out, s, i) => out + s + (i < vals.length ? juntar(vals[i]) : ''), '');
const juntar = (v) => (Array.isArray(v) ? v.map(juntar).join('') : v === false || v == null ? '' : String(v));

/** URL absoluta do site para um caminho ("/" ou "/desenvolvimento-de-sistemas"). */
export const urlAbs = (caminho) => site.url + caminho.replace(/^\//, '');

/** Link do WhatsApp com a mensagem já escrita. */
export const waHref = (msg) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

/**
 * Atributos de um link de WhatsApp. O href já sai pronto no HTML (funciona sem JS e
 * é lido por buscadores); data-origem identifica de onde veio o clique no analytics.
 */
export const waAttrs = (msg, origem) =>
    `href="${esc(waHref(msg))}" target="_blank" rel="noopener" data-origem="${esc(origem)}"`;

/** Ícone do sprite (ver components.mjs → sprite). */
export const icone = (id, extra = '') => `<svg aria-hidden="true"${extra ? ' ' + extra : ''}><use href="#${id}"/></svg>`;

export const folha = (extra = '') => icone('folha', extra);
