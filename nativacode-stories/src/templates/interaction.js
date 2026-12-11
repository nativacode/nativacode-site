// Templates de interação: deixam espaço livre para enquete, caixa de perguntas ou link nativos.
import { rich, esc, icon, tag, watermark } from '../components/core.js';

// Variantes: top (pergunta no alto), card (pergunta em cartão), split (ícone + pergunta), avatar (com foto do fundador).
export function ask(s, ctx) {
  const f = s.fields;
  const v = s.variant || 'top';
  const z = ctx.zone(s.interaction);
  const q = `<h1 class="t-${s.size || 'h1'} fit balance" data-max="${s.maxTitle || 600}">${rich(f.title)}</h1>`;
  const small = f.sub ? `<p class="t-body-l t-muted pretty">${rich(f.sub)}</p>` : '';
  if (v === 'card') {
    return { html: `<div class="ask v-card"><div class="ask-card">${f.icon ? `<div class="icon-chip">${icon(f.icon)}</div>` : ''}${q}${small}</div>${z}</div>` };
  }
  if (v === 'split') {
    return { html: `<div class="ask v-split"><div class="ask-ic">${icon(f.icon || 'question')}</div>${f.eyebrow ? `<p class="t-label t-accent">${esc(f.eyebrow)}</p>` : ''}${q}${small}${z}</div>` };
  }
  if (v === 'avatar') {
    const img = s.image && ctx.assetOk(s.image) ? `<img src="${esc(s.image)}" alt="">` : '';
    return { html: `<div class="ask v-avatar"><div class="ask-who"><div class="ask-av">${img}</div><div><b>${esc(f.name)}</b><span>${esc(f.role)}</span></div></div>${q}${small}${z}</div>` };
  }
  if (v === 'bottom') {
    return { html: `<div class="ask v-bottom">${f.eyebrow ? tag(f.eyebrow, 'accent') : ''}${q}${small}${z}</div>`, deco: watermark({ left: -200, top: 300, width: 760 }) };
  }
  return { html: `<div class="ask v-top">${f.eyebrow ? tag(f.eyebrow, 'accent') : ''}${q}${small}${z}</div>` };
}

// Chamada comercial com espaço para link do WhatsApp.
export function linkcta(s, ctx) {
  const f = s.fields;
  const accent = s.theme === 'accent';
  return {
    html: `<div class="linkcta ${accent ? 'on-accent' : ''}">
      ${f.eyebrow ? `<p class="t-label">${esc(f.eyebrow)}</p>` : ''}
      <h1 class="t-${s.size || 'display'} fit balance" data-max="560">${rich(f.title)}</h1>
      ${f.text ? `<p class="t-body-l pretty ${accent ? 'muted' : 't-muted'}">${rich(f.text)}</p>` : ''}
      ${ctx.zone(s.interaction)}
      ${f.contact ? `<div class="lc-contact">${icon('whatsapp')}<span>${esc(f.contact)}</span></div>` : ''}
    </div>`,
    deco: accent ? watermark({ right: -240, top: 980, width: 900, outline: true }) : '',
  };
}
