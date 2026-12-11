// Templates de tipografia e texto editorial.
import { rich, esc, icon, tag, watermark, foot } from '../components/core.js';
import { art } from '../components/art.js';

const sub = (t, cls = 't-body-l t-muted') => (t ? `<p class="${cls} pretty">${rich(t)}</p>` : '');

// Título forte + destaque + ilustração. Variantes: art-bottom, art-top, center.
export function impact(s) {
  const f = s.fields;
  const size = s.size || 'display';
  const head = `<h1 class="t-${size} fit balance" data-max="${s.maxTitle || 640}">${rich(f.title)}${f.highlight ? `<br><em>${rich(f.highlight)}</em>` : ''}</h1>`;
  const text = `<div class="im-text">${f.eyebrow ? tag(f.eyebrow, 'accent') : ''}${head}${sub(f.sub)}</div>`;
  const pic = s.art ? `<div class="im-art">${art(s.art)}</div>` : '';
  const v = s.variant || 'art-bottom';
  if (v === 'art-top') return { html: `<div class="impact v-top">${pic}${text}</div>` };
  if (v === 'center') return { html: `<div class="impact v-center">${text}${pic}</div>`, deco: s.watermark ? watermark({ right: -260, bottom: 120, width: 980 }) : '' };
  return { html: `<div class="impact v-bottom">${text}${pic}</div>` };
}

// Pergunta provocativa com interrogação gigante ao fundo.
export function question(s) {
  const f = s.fields;
  return {
    html: `<div class="question ${s.variant === 'bottom' ? 'v-bottom' : ''}">
      ${f.eyebrow ? tag(f.eyebrow) : ''}
      <h1 class="t-${s.size || 'h1'} fit balance" data-max="760">${rich(f.title)}</h1>
      ${f.highlight ? `<p class="t-h2 q-hl fit balance" data-max="320"><em>${rich(f.highlight)}</em></p>` : ''}
      ${sub(f.sub)}
    </div>`,
    deco: `<div class="qmark-deco">?</div>`,
  };
}

// Palavra riscada: "Nem toda empresa precisa de um ~aplicativo~"
export function strike(s) {
  const f = s.fields;
  return {
    html: `<div class="strike">
      <h1 class="t-display fit" data-max="760">${rich(f.before)} <span class="struck">${esc(f.strike)}</span></h1>
      <div class="rule accent"></div>
      <p class="t-h1 fit" data-max="260"><em>${rich(f.highlight)}</em></p>
      ${sub(f.sub)}
    </div>`,
  };
}

// Pergunta + resposta gigante ("Não.")
export function answer(s) {
  const f = s.fields;
  return {
    html: `<div class="answer">
      <h1 class="t-h2 fit balance" data-max="420">${rich(f.question)}</h1>
      <p class="t-mega answer-word">${rich(f.answer)}</p>
      ${sub(f.sub)}
    </div>`,
    deco: `<div class="answer-bar"></div>`,
  };
}

// Duas frases em oposição, separadas por ilustração.
export function split(s) {
  const f = s.fields;
  return {
    html: `<div class="split">
      <h1 class="t-display fit" data-max="300">${rich(f.top)}</h1>
      <div class="split-art">${art(s.art || 'fire')}</div>
      <h2 class="t-h1 fit balance" data-max="360"><em>${rich(f.bottom)}</em></h2>
    </div>`,
  };
}

// Texto editorial: abertura grande, corpo, fechamento.
export function editorial(s) {
  const f = s.fields;
  const chips = f.chips ? `<div class="chips">${f.chips.map((c) => `<span class="chip ${s.chipStyle || ''}">${rich(c)}</span>`).join('')}</div>` : '';
  return {
    html: `<div class="editorial ${s.variant || ''}">
      <div class="ed-quote">“</div>
      <h1 class="t-h1 fit balance" data-max="560">${rich(f.lead)}</h1>
      ${f.text ? `<p class="t-body-l t-muted pretty fit" data-max="400">${rich(f.text)}</p>` : ''}
      ${chips}
      ${f.closing ? `<div class="ed-close"><div class="rule accent"></div><p class="t-h3 fit balance" data-max="300">${rich(f.closing)}</p></div>` : ''}
    </div>`,
    deco: s.watermark ? watermark({ right: -300, top: 820, width: 900 }) : '',
  };
}

// Verbete de dicionário.
export function definition(s) {
  const f = s.fields;
  return {
    html: `<div class="definition">
      <div class="def-head"><h1 class="t-h1">${rich(f.term)}</h1><p class="t-label t-muted">${esc(f.phonetic)}</p></div>
      <div class="rule"></div>
      <p class="def-class t-label">${esc(f.klass)}</p>
      <p class="t-h3 t-light pretty fit" data-max="440">${rich(f.definition)}</p>
      <ul class="def-neg">${f.negatives.map((n) => `<li>${icon('x')}<span>${rich(n)}</span></li>`).join('')}</ul>
    </div>`,
  };
}

// Listas de menos/mais.
export function contrast(s) {
  const f = s.fields;
  const row = (t, sign) => `<li class="${sign}"><span class="sign">${icon(sign === 'minus' ? 'minus' : 'plus')}</span><span>${rich(t)}</span></li>`;
  return {
    html: `<div class="contrast">
      ${f.lead ? `<p class="t-label t-muted">${esc(f.lead)}</p>` : ''}
      <ul class="ct-list">${f.minus.map((t) => row(t, 'minus')).join('')}${f.plus.map((t) => row(t, 'plus')).join('')}</ul>
      <div class="ct-close"><p class="t-h2 fit balance" data-max="360">${rich(f.closing)}</p></div>
    </div>`,
  };
}

// Itens que se acumulam, como papéis empilhados.
export function stack(s) {
  const f = s.fields;
  const n = f.items.length;
  const items = f.items.map((t, i) => `<div class="st-item" style="--i:${i};--n:${n}"><span class="st-n">${String(i + 1).padStart(2, '0')}</span><span>${rich(t)}</span></div>`).join('');
  return {
    html: `<div class="stack"><div class="st-pile">${items}</div><div class="st-close"><p class="t-h2 fit balance" data-max="380">${rich(f.closing)}</p></div></div>`,
  };
}

// Bolhas de conversa espalhadas.
export function scatter(s) {
  const f = s.fields;
  const offs = [0, 140, 40, 200];
  const items = f.items.map(([t, ic], i) => `<div class="sc-item" style="margin-left:${offs[i % offs.length]}px">${icon(ic)}<span>${rich(t)}</span></div>`).join('');
  return {
    html: `<div class="scatter"><div class="sc-items">${items}</div><div class="sc-close"><div class="rule accent"></div><p class="t-h3 fit balance" data-max="420">${rich(f.closing)}</p></div></div>`,
  };
}

// Número em destaque.
export function number(s) {
  const f = s.fields;
  return {
    html: `<div class="number ${s.variant || ''}">
      ${s.art ? `<div class="nb-art">${art(s.art)}</div>` : ''}
      <p class="t-h2 fit balance" data-max="260">${rich(f.pre)}</p>
      <div class="nb-value"><span class="nb-big">${esc(f.value)}</span><span class="nb-unit">${rich(f.unit)}</span></div>
      ${sub(f.sub)}
    </div>`,
  };
}

// Conta passo a passo (simulação).
export function calc(s) {
  const f = s.fields;
  const rows = f.rows.map(([op, v, l], i) => `<div class="cl-row"><span class="cl-op">${esc(op)}</span><span class="cl-v">${esc(v)}</span><span class="cl-l">${esc(l)}</span></div>`).join('');
  return {
    html: `<div class="calc">
      ${f.tag ? tag(f.tag, 'warn') : ''}
      ${f.lead ? `<p class="t-h3 fit balance" data-max="240">${rich(f.lead)}</p>` : ''}
      <div class="cl-card">${rows}<div class="cl-eq"></div><div class="cl-res"><span class="cl-rv">${esc(f.result[0])}</span><span class="cl-rl">${esc(f.result[1])}</span></div></div>
      <p class="t-body-l pretty fit" data-max="300">${rich(f.text)}</p>
      ${f.extra ? `<div class="cl-extra">${f.extra}</div>` : ''}
    </div>`,
  };
}

// Apresentação institucional com logo grande.
export function brand(s) {
  const f = s.fields;
  return {
    html: `<div class="brandpage ${s.variant || ''}">
      <div class="bp-top">${f.lead ? `<p class="t-h2 fit balance" data-max="560">${rich(f.lead)}</p>` : ''}${f.text ? `<p class="t-body-l t-muted pretty fit" data-max="380">${rich(f.text)}</p>` : ''}</div>
      ${f.tags ? `<div class="chips">${f.tags.map((t) => `<span class="chip">${rich(t)}</span>`).join('')}</div>` : ''}
      <div class="bp-lock"><img src="assets/brand/logo.svg" alt="NativaCode"><p class="t-label">${esc(f.slogan || 'Tecnologia sob medida no seu bolso.')}</p></div>
    </div>`,
    deco: watermark({ right: -220, top: 520, width: 980 }),
  };
}

// Encerramento com logo e link.
export function finale(s, ctx) {
  const f = s.fields;
  return {
    html: `<div class="finale">
      <h1 class="t-display fit balance" data-max="560">${rich(f.title)}</h1>
      <p class="t-body-l pretty">${rich(f.text)}</p>
      ${ctx.zone(s.interaction)}
      <div class="fn-lock"><img src="assets/brand/logo.svg" alt="NativaCode"><p class="t-label">${esc(f.slogan)}</p></div>
    </div>`,
  };
}
