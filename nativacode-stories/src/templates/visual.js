// Templates visuais: diagramas, fluxos, comparações, mockups e fotos.
import { rich, esc, icon, tag, phone, laptop, media, ilist, watermark } from '../components/core.js';
import { art } from '../components/art.js';

// Informação concentrada em uma pessoa x centralizada.
export function hub(s) {
  const f = s.fields;
  const A = 'var(--accent)', M = 'var(--muted)', L = 'rgba(255,255,255,.16)';
  const docs = (cx, cy, r, n) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  const left = docs(200, 210, 150, 6).map(([x, y]) => `<line x1="200" y1="210" x2="${x}" y2="${y}" stroke="${L}" stroke-width="3"/><rect x="${x - 26}" y="${y - 32}" width="52" height="64" rx="8" fill="var(--surface)" stroke="${M}" stroke-width="3"/>`).join('');
  const right = docs(688, 210, 150, 6).map(([x, y]) => `<line x1="688" y1="210" x2="${x}" y2="${y}" stroke="${A}" stroke-width="3" opacity=".5"/><circle cx="${x}" cy="${y}" r="30" fill="var(--surface)" stroke="${M}" stroke-width="3"/><circle cx="${x}" cy="${y - 7}" r="9" fill="${M}"/><path d="M${x - 15} ${y + 18} a15 13 0 0 1 30 0" fill="${M}"/>`).join('');
  const diagram = `<svg viewBox="0 0 888 460" width="888" height="460">
    ${left}<circle cx="200" cy="210" r="56" fill="var(--warn)" opacity=".18"/><circle cx="200" cy="196" r="18" fill="var(--warn)"/><path d="M172 238 a28 24 0 0 1 56 0" fill="var(--warn)"/>
    ${right}<g transform="translate(648 168)" color="${A}"><rect x="0" y="0" width="80" height="84" rx="18" fill="${A}"/></g><g transform="translate(660 182)"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" stroke-width="2"><ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg></g>
    <text x="200" y="440" text-anchor="middle" font-family="JetBrains Mono" font-size="24" letter-spacing=".12em" fill="${M}">${esc(f.leftLabel)}</text>
    <text x="688" y="440" text-anchor="middle" font-family="JetBrains Mono" font-size="24" letter-spacing=".12em" fill="${A}">${esc(f.rightLabel)}</text></svg>`;
  return {
    html: `<div class="hub"><p class="t-h3 fit balance" data-max="420">${rich(f.text)}</p><div class="hub-diagram">${diagram}</div><div class="hub-close"><div class="rule accent"></div><p class="t-body-l fit pretty" data-max="220">${rich(f.closing)}</p></div></div>`,
  };
}

// Fluxo vertical numerado.
export function flow(s) {
  const f = s.fields;
  const steps = f.steps.map(([t, ic], i) => `<li class="${i === 0 ? 'first' : ''}"><span class="fl-dot">${icon(ic)}</span><span class="fl-n">${String(i + 1).padStart(2, '0')}</span><span class="fl-t">${rich(t)}</span></li>`).join('');
  return { html: `<div class="flow">${f.lead ? `<p class="t-label t-muted">${esc(f.lead)}</p>` : ''}<ol class="fl-list">${steps}</ol><p class="t-h3 fit balance fl-close" data-max="260">${rich(f.text)}</p></div>` };
}

// Celular com captura real + título.
export function device(s, ctx) {
  const f = s.fields;
  const v = s.variant || 'right';
  return {
    html: `<div class="device v-${v}">
      <div class="dv-text">${f.tag ? tag(f.tag, 'accent') : ''}<h1 class="t-${s.size || 'h1'} fit balance" data-max="${v === 'bottom' ? 420 : 620}">${rich(f.title)}</h1>${f.sub ? `<p class="t-body t-muted pretty">${rich(f.sub)}</p>` : ''}${f.items ? ilist(f.items) : ''}</div>
      <div class="dv-phone">${phone(s.image, { width: s.phoneWidth || 470, ctx, label: s.imageLabel || 'Captura real do sistema' })}${f.badge ? `<div class="dv-badge">${icon(f.badgeIcon || 'clock')}<span>${rich(f.badge)}</span></div>` : ''}</div>
    </div>`,
  };
}

// Funcionalidades do produto com celular menor.
export function features(s, ctx) {
  const f = s.fields;
  return {
    html: `<div class="features">
      <div class="ft-head">${tag(f.tag, 'accent')}<h1 class="t-h2 fit balance" data-max="300">${rich(f.title)}</h1></div>
      <div class="ft-body">${ilist(f.items)}<div class="ft-phone">${phone(s.image, { width: 330, ctx })}</div></div>
      <p class="t-body t-muted pretty fit" data-max="200">${rich(f.text)}</p>
    </div>`,
  };
}

// Celular + computador.
export function devices(s, ctx) {
  const f = s.fields;
  return {
    html: `<div class="devices">
      <p class="t-h3 fit balance" data-max="320">${rich(f.text)}</p>
      <div class="dvs-stage">${laptop(s.image2, { width: 700, ctx })}<div class="dvs-phone">${phone(s.image, { width: 250, ctx })}</div></div>
      <div class="dvs-lines">${f.lines.map((l) => `<span>${rich(l)}</span>`).join('')}</div>
    </div>`,
  };
}

// Foto real (ou espaço reservado) + texto.
export function photo(s, ctx) {
  const f = s.fields;
  return {
    html: `<div class="photo">
      <div class="ph-frame">${media(s.image, s.imageLabel || 'Foto real', s.imageHint, ctx)}${f.caption ? `<span class="ph-cap">${esc(f.caption)}</span>` : ''}</div>
      <p class="t-h3 fit balance" data-max="260">${rich(f.text)}</p>
      ${f.chips ? `<div class="chips">${f.chips.map((c, i) => `<span class="chip ${i === f.chips.length - 1 ? 'on' : ''}">${rich(c)}</span>`).join('')}</div>` : ''}
    </div>`,
  };
}

// Grade de fatores (2 x 2).
export function factors(s) {
  const f = s.fields;
  return {
    html: `<div class="factors">
      <p class="t-h2 fit balance" data-max="320">${rich(f.lead)}</p>
      <div class="fc-grid">${f.items.map(([t, ic], i) => `<div class="fc-item">${icon(ic)}<span class="fc-n">0${i + 1}</span><b>${rich(t)}</b></div>`).join('')}</div>
      <div class="fc-close"><div class="rule accent"></div><p class="t-h3 fit balance" data-max="200">${rich(f.closing)}</p></div>
    </div>`,
  };
}

// Integração entre sistemas.
export function integration(s) {
  const f = s.fields;
  return {
    html: `<div class="integration">
      <p class="t-h3 fit balance" data-max="300">${rich(f.lead)}</p>
      <div class="in-art">${art('plug')}</div>
      ${ilist(f.items)}
      <p class="in-note">${icon('search')}<span>${rich(f.note)}</span></p>
    </div>`,
  };
}

// Pilares em cartões.
export function pillars(s) {
  const f = s.fields;
  return {
    html: `<div class="pillars">
      <p class="t-h3 fit balance" data-max="360">${rich(f.lead)}</p>
      <div class="pl-list">${f.items.map(([t, d, ic]) => `<div class="card pl-card">${icon(ic)}<div><h4>${rich(t)}</h4>${d ? `<p>${rich(d)}</p>` : ''}</div></div>`).join('')}</div>
      ${f.closing ? `<p class="t-h3 fit balance pl-close" data-max="200">${rich(f.closing)}</p>` : ''}
    </div>`,
  };
}

// Linha do tempo ascendente depois da entrega.
export function timeline(s) {
  const f = s.fields;
  const n = f.steps.length;
  const pts = f.steps.map((_, i) => [40 + i * ((808) / (n - 1)), 300 - i * 62]);
  const path = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const svgDiag = `<svg viewBox="0 0 888 360" width="888" height="360"><path d="${path}" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${pts[n - 1][0]} ${pts[n - 1][1]} L 888 ${pts[n - 1][1] - 40}" stroke="var(--accent)" stroke-width="5" stroke-dasharray="3 14" stroke-linecap="round"/>${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 0 ? 22 : 16}" fill="${i === 0 ? 'var(--bg)' : 'var(--accent)'}" stroke="var(--accent)" stroke-width="5"/>`).join('')}</svg>`;
  return {
    html: `<div class="timeline">
      <p class="t-h2 fit balance" data-max="340">${rich(f.lead)}</p>
      <div class="tl-diag">${svgDiag}</div>
      <ol class="tl-steps">${f.steps.map((t, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${rich(t)}</li>`).join('')}</ol>
      <p class="t-body-l t-muted pretty fit" data-max="220">${rich(f.closing)}</p>
    </div>`,
  };
}

// Do problema ao requisito (funil).
export function transform(s) {
  const f = s.fields;
  return {
    html: `<div class="transform">
      <p class="t-h2 fit balance" data-max="300">${rich(f.lead)}</p>
      <div class="tf-from">${icon('question')}<span>${rich(f.from)}</span></div>
      <div class="tf-mid">${f.middle.map((m) => `<span>${rich(m)}</span>`).join('')}</div>
      <div class="tf-to">${icon('list')}<span>${rich(f.to)}</span></div>
      <p class="t-body t-muted pretty fit" data-max="220">${rich(f.text)}</p>
    </div>`,
  };
}

// Várias versões de planilha.
export function sheets(s) {
  const f = s.fields;
  const files = f.files.map((n, i) => `<div class="sh-file" style="--i:${i}">${icon('table')}<span>${esc(n)}</span></div>`).join('');
  return {
    html: `<div class="sheets">
      <p class="t-h3 fit balance" data-max="420">${rich(f.text)}</p>
      <div class="sh-pile">${files}</div>
      <div class="sh-close"><p class="t-body-l t-muted">${rich(f.closing1)}</p><p class="t-h2 fit balance" data-max="260">${rich(f.closing2)}</p></div>
    </div>`,
  };
}

// Antes x depois.
export function compare(s) {
  const f = s.fields;
  const col = (d, cls, ic) => `<div class="cp-col ${cls}"><p class="cp-label">${esc(d.label)}</p><ul>${d.items.map((t) => `<li>${icon(ic)}<span>${rich(t)}</span></li>`).join('')}</ul></div>`;
  return {
    html: `<div class="compare">${f.tag ? tag(f.tag, 'warn') : ''}${col(f.before, 'before', 'x')}<div class="cp-arrow">${icon('arrowDown')}</div>${col(f.after, 'after', 'check')}</div>`,
  };
}

// Degraus.
export function stairs(s) {
  const f = s.fields;
  const n = f.steps.length;
  return {
    html: `<div class="stairs">
      <div class="sr-steps">${f.steps.map((t, i) => `<div class="sr-step" style="--i:${i};--n:${n}"><span class="sr-n">${String(i + 1).padStart(2, '0')}</span><span class="sr-t">${rich(t)}</span></div>`).join('')}</div>
      <div class="sr-close"><div class="rule accent"></div><p class="t-h2 fit balance" data-max="300">${rich(f.closing)}</p></div>
    </div>`,
  };
}

// Apresentação do fundador com foto real.
export function founder(s, ctx) {
  const f = s.fields;
  return {
    html: `<div class="founder">
      <div class="fd-photo">${media(s.image, 'Foto profissional real do fundador', 'Salvar em src/' + (s.image || ''), ctx)}</div>
      <div class="fd-text"><h1 class="t-display">${rich(f.title)}</h1><p class="t-body-l t-muted">${rich(f.role)}</p></div>
    </div>`,
  };
}

// Biografia com número.
export function bio(s) {
  const f = s.fields;
  return {
    html: `<div class="bio">
      <div class="bio-num"><span class="nb-big">${esc(f.number)}</span><span class="t-label t-muted">${esc(f.numberLabel)}</span></div>
      <p class="t-h3 t-light pretty fit" data-max="520">${rich(f.text)}</p>
      <div class="bio-quote"><div class="rule accent"></div><p class="t-h3 fit balance" data-max="320">${rich(f.quote)}</p><p class="t-label t-muted">${esc(f.sign)}</p></div>
    </div>`,
  };
}

// Grade de categorias com ícones.
export function grid(s) {
  const f = s.fields;
  return {
    html: `<div class="grid6">
      ${f.lead ? `<p class="t-h3 fit balance" data-max="240">${rich(f.lead)}</p>` : ''}
      <div class="g6">${f.items.map(([t, ic], i) => `<div class="g6-item">${icon(ic)}<span class="g6-n">${String(i + 1).padStart(2, '0')}</span><b>${rich(t)}</b></div>`).join('')}</div>
      ${f.closing ? `<p class="t-body t-muted pretty">${rich(f.closing)}</p>` : ''}
    </div>`,
  };
}
