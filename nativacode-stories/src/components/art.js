// Ilustrações vetoriais minimalistas, uma por ideia. Todas em viewBox 888 de largura.
import { icon } from './icons.js';

const A = 'var(--accent)', M = 'var(--muted)', F = 'var(--faint)', S = 'var(--surface)', S2 = 'var(--surface-2)', L = 'rgba(255,255,255,.14)';
const svg = (h, body, extra = '') => `<svg viewBox="0 0 888 ${h}" width="888" height="${h}" xmlns="http://www.w3.org/2000/svg" ${extra}>${body}</svg>`;
const T = (x, y, t, { size = 26, fill = M, anchor = 'start', weight = 400, mono = true, ls = '.12em' } = {}) =>
  `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="${mono ? 'JetBrains Mono' : 'Poppins'}" letter-spacing="${ls}">${t}</text>`;

function person(x, y, s = 1, { stroke = M, dash = '', fill = 'none', sw = 4 } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" stroke="${stroke}" stroke-width="${sw / s}" ${dash ? `stroke-dasharray="${dash}"` : ''}><circle cx="0" cy="-58" r="34"/><path d="M-62 40 C-62 -4 -34 -14 0 -14 S62 -4 62 40 Z"/></g>`;
}

function gearPath(cx, cy, r, teeth, depth) {
  const pts = [];
  const n = teeth * 4;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = (i % 4 < 2) ? r + depth : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
}

export const ART = {
  // Crescimento x base desorganizada
  growth: () => {
    const bars = [120, 190, 270, 360, 470].map((h, i) => `<rect x="${400 + i * 98}" y="${540 - h}" width="70" height="${h}" rx="14" fill="${A}" opacity="${0.25 + i * 0.18}"/>`).join('');
    const sheets = [[-9, 40, 330], [6, 90, 350], [-3, 30, 380], [11, 120, 400]].map(([r, x, y], i) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><rect width="210" height="150" rx="10" fill="${S}" stroke="${M}" stroke-width="3"/>${[34, 62, 90, 118].map((ly) => `<path d="M24 ${ly}h${120 + ((i + ly) % 3) * 18}" stroke="${F}" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`).join('');
    return svg(580, `${sheets}${bars}<path d="M400 360 L498 300 L596 240 L694 150 L792 40" fill="none" stroke="${A}" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round"/><path d="M772 40h26v26" fill="none" stroke="${A}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-8 792 40)"/><line x1="0" y1="545" x2="888" y2="545" stroke="${L}" stroke-width="3"/>${T(0, 578, 'PROCESSOS', { size: 24 })}${T(888, 578, 'CRESCIMENTO', { size: 24, anchor: 'end', fill: A })}`);
  },

  // Relógio com 30 minutos destacados
  clock: () => {
    const ticks = Array.from({ length: 60 }, (_, i) => {
      const a = (i / 60) * Math.PI * 2 - Math.PI / 2, r1 = i % 5 ? 232 : 214, r2 = 250;
      return `<line x1="${444 + r1 * Math.cos(a)}" y1="${300 + r1 * Math.sin(a)}" x2="${444 + r2 * Math.cos(a)}" y2="${300 + r2 * Math.sin(a)}" stroke="${i < 30 ? A : F}" stroke-width="${i % 5 ? 3 : 6}" stroke-linecap="round"/>`;
    }).join('');
    return svg(600, `<circle cx="444" cy="300" r="190" fill="${S}"/><path d="M444 300 L444 140 A160 160 0 0 1 444 460 Z" fill="${A}" opacity=".16"/>${ticks}<line x1="444" y1="300" x2="444" y2="150" stroke="#fff" stroke-width="8" stroke-linecap="round"/><line x1="444" y1="300" x2="444" y2="420" stroke="${A}" stroke-width="8" stroke-linecap="round"/><circle cx="444" cy="300" r="14" fill="#fff"/>`);
  },

  // Equipe com uma ausência
  absent: () => {
    const xs = [104, 274, 444, 614, 784];
    const ppl = xs.map((x, i) => i === 2 ? person(x, 300, 1.25, { stroke: A, dash: '10 12', sw: 5 }) : person(x, 300, 1, { stroke: M, fill: S })).join('');
    return svg(420, `${ppl}<circle cx="444" cy="226" r="0"/>${T(444, 240, '?', { size: 64, fill: A, anchor: 'middle', weight: 600, mono: false, ls: 0 })}<line x1="0" y1="392" x2="888" y2="392" stroke="${L}" stroke-width="3"/>${T(444, 420, 'AMANHÃ, 8H', { size: 24, anchor: 'middle' })}`);
  },

  // Conversas acumuladas
  chat: () => {
    const b = [
      [0, 0, 520, 'file', 'Pedido 2º lote, confirma?'],
      [300, 120, 588, 'money', 'Segue o orçamento atualizado'],
      [40, 240, 500, 'image', 'Foto da nota fiscal'],
      [260, 360, 628, 'cart', 'Cliente pediu mais 40 unidades'],
      [0, 480, 640, 'clock', 'Isso ficou pra quando mesmo?'],
    ];
    const bubbles = b.map(([x, y, w, ic, t], i) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="96" rx="30" fill="${i === 4 ? 'none' : S}" stroke="${i === 4 ? A : L}" stroke-width="3"/><g transform="translate(26 24)" color="${i === 4 ? A : M}">${icon(ic).replace('<span class="ico ">', '').replace('</span>', '').replace('<svg ', '<svg width="48" height="48" ')}</g>${T(96, 60, t, { size: 30, fill: i === 4 ? A : '#E6E6EA', mono: false, ls: 0 })}</g>`).join('');
    return svg(600, `${bubbles}<g transform="translate(800 0)"><circle cx="40" cy="40" r="44" fill="${A}"/>${T(40, 52, '99+', { size: 30, fill: 'var(--accent-ink)', anchor: 'middle', weight: 700, mono: false, ls: 0 })}</g>`);
  },

  // Régua: sob medida
  ruler: () => {
    const ticks = Array.from({ length: 45 }, (_, i) => `<line x1="${24 + i * 19.2}" y1="140" x2="${24 + i * 19.2}" y2="${i % 10 === 0 ? 70 : i % 5 === 0 ? 92 : 108}" stroke="${i >= 10 && i <= 36 ? A : M}" stroke-width="3"/>`).join('');
    const nums = [0, 10, 20, 30, 40].map((n) => T(24 + n * 19.2, 56, n, { size: 24, anchor: 'middle' })).join('');
    return svg(380, `<rect x="0" y="0" width="888" height="160" rx="20" fill="${S}" stroke="${L}" stroke-width="3"/>${ticks}${nums}<path d="M216 230 v-30 M715 230 v-30 M216 215 H715" stroke="${A}" stroke-width="4" fill="none"/><rect x="306" y="262" width="320" height="70" rx="35" fill="${A}"/>${T(466, 308, 'SUA EMPRESA', { size: 28, fill: 'var(--accent-ink)', anchor: 'middle', weight: 400 })}`);
  },

  // Peça quadrada x encaixe redondo
  peg: () => svg(440, `
    <rect x="40" y="60" width="330" height="330" rx="40" fill="${S}" stroke="${L}" stroke-width="3"/>
    <circle cx="205" cy="225" r="100" fill="var(--bg)" stroke="${M}" stroke-width="3" stroke-dasharray="8 10"/>
    <rect x="130" y="40" width="150" height="150" rx="16" fill="none" stroke="${M}" stroke-width="5" transform="rotate(12 205 115)"/>
    <path d="M410 225 H478" stroke="${A}" stroke-width="5" stroke-linecap="round"/><path d="M458 205 l22 20 -22 20" fill="none" stroke="${A}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="518" y="60" width="330" height="330" rx="40" fill="${S}" stroke="${A}" stroke-width="3"/>
    <rect x="608" y="150" width="150" height="150" rx="16" fill="${A}"/>
    ${T(205, 432, 'HOJE', { size: 24, anchor: 'middle' })}${T(683, 432, 'SOB MEDIDA', { size: 24, anchor: 'middle', fill: A })}`),

  // Rascunho antes do código
  cursor: () => svg(470, `
    <rect x="0" y="0" width="888" height="300" rx="28" fill="${S}" stroke="${L}" stroke-width="3"/>
    ${['entender', 'planejar', 'construir'].map((t, i) => `<g transform="translate(${50 + i * 280} 90)"><rect width="230" height="120" rx="20" fill="none" stroke="${i === 0 ? A : M}" stroke-width="3" stroke-dasharray="${i === 0 ? '' : '8 8'}"/>${T(115, 70, t.toUpperCase(), { size: 24, anchor: 'middle', fill: i === 0 ? A : M })}</g>${i < 2 ? `<path d="M${286 + i * 280} 150 h38" stroke="${M}" stroke-width="3"/>` : ''}`).join('')}
    <g transform="translate(0 340)"><rect width="888" height="120" rx="24" fill="var(--bg-deep)" stroke="${L}" stroke-width="3"/>${T(40, 72, '1', { size: 30, fill: F })}<line x1="90" y1="22" x2="90" y2="98" stroke="${L}" stroke-width="3"/><rect x="120" y="36" width="20" height="48" fill="${A}"/>${T(848, 72, 'LINHA 1', { size: 22, anchor: 'end', fill: F })}</g>`),

  // Camadas: código é só a ponta
  layers: () => {
    const labels = ['código', 'testes', 'desenvolvimento', 'requisitos', 'planejamento'];
    const g = labels.map((l, i) => {
      const y = 60 + i * 96, top = i === 0;
      return `<g transform="translate(0 ${y})"><path d="M330 0 L640 90 L330 180 L20 90 Z" fill="${top ? A : S}" fill-opacity="${top ? 0.9 : 1}" stroke="${top ? A : L}" stroke-width="3"/>${T(680, 100, l.toUpperCase(), { size: 24, fill: top ? A : M })}</g>`;
    }).reverse().join('');
    return svg(680, g);
  },

  // Do emaranhado à linha reta
  untangle: () => svg(360, `
    <path d="M10 180 C60 40 140 320 180 160 S120 40 240 120 S300 320 330 190 S260 60 380 150 S430 230 470 180" fill="none" stroke="${M}" stroke-width="5" stroke-linecap="round"/>
    <path d="M470 180 H850" stroke="${A}" stroke-width="6" stroke-linecap="round"/><circle cx="858" cy="180" r="18" fill="${A}"/>
    ${T(10, 340, 'COMPLICADO', { size: 24 })}${T(858, 340, 'SIMPLES', { size: 24, anchor: 'end', fill: A })}`),

  // Dois sistemas conectados
  plug: () => {
    const box = (x, t, hi) => `<g transform="translate(${x} 60)"><rect width="270" height="270" rx="36" fill="${S}" stroke="${hi ? A : L}" stroke-width="3"/>${[70, 110, 150].map((y, i) => `<rect x="40" y="${y}" width="${190 - i * 40}" height="16" rx="8" fill="${F}"/>`).join('')}<rect x="40" y="200" width="90" height="30" rx="15" fill="${hi ? A : M}" opacity=".7"/>${T(135, 320, t, { size: 24, anchor: 'middle' })}</g>`;
    return svg(400, `${box(0, 'SISTEMA A')}${box(618, 'SISTEMA B')}<path d="M270 195 C340 195 340 150 400 150 M618 195 C548 195 548 240 488 240" fill="none" stroke="${M}" stroke-width="5"/><rect x="396" y="128" width="54" height="44" rx="10" fill="${A}"/><rect x="438" y="218" width="54" height="44" rx="10" fill="none" stroke="${A}" stroke-width="4"/><path d="M450 140h22M450 160h22" stroke="${A}" stroke-width="6" stroke-linecap="round"/><path d="M444 176 v30" stroke="${A}" stroke-width="3" stroke-dasharray="4 6"/>`);
  },

  // Equipe com dúvida
  team: () => svg(400, `${person(214, 290, 0.95, { fill: S })}${person(444, 270, 1.15, { stroke: '#fff', fill: S })}${person(674, 290, 0.95, { fill: S })}
    <g transform="translate(500 30)"><path d="M0 30 a30 30 0 0 1 30-30 h120 a30 30 0 0 1 30 30 v50 a30 30 0 0 1-30 30 h-90 l-30 26 v-26 a30 30 0 0 1-30-30z" fill="${A}"/>${T(90, 78, '?', { size: 58, fill: 'var(--accent-ink)', anchor: 'middle', weight: 700, mono: false, ls: 0 })}</g>
    <line x1="0" y1="380" x2="888" y2="380" stroke="${L}" stroke-width="3"/>`),

  // Entrega concluída, linha continua
  badge: () => svg(380, `
    <path d="M0 190 H888" stroke="${L}" stroke-width="3"/>
    <path d="M300 190 H888" stroke="${A}" stroke-width="4" stroke-dasharray="3 16" stroke-linecap="round"/>
    <circle cx="210" cy="190" r="150" fill="${S}" stroke="${A}" stroke-width="5"/><path d="M140 192 l46 46 96-100" fill="none" stroke="${A}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    ${[480, 640, 800].map((x, i) => `<circle cx="${x}" cy="190" r="${14 - i * 2}" fill="${A}" opacity="${0.8 - i * 0.25}"/>`).join('')}
    ${T(210, 375, 'ENTREGA', { size: 24, anchor: 'middle' })}${T(888, 150, 'E DEPOIS?', { size: 24, anchor: 'end', fill: A })}`),

  // Folha em branco
  blank: () => svg(500, `
    <g transform="rotate(-4 300 250)"><rect x="120" y="20" width="420" height="470" rx="24" fill="${S}" stroke="${L}" stroke-width="3"/>${[110, 170, 230, 290, 350, 410].map((y) => `<path d="M170 ${y} H490" stroke="${L}" stroke-width="3" stroke-dasharray="10 12"/>`).join('')}</g>
    <g transform="translate(600 60) rotate(30)"><rect width="44" height="320" rx="10" fill="none" stroke="${A}" stroke-width="4"/><path d="M0 320 L22 370 L44 320" fill="none" stroke="${A}" stroke-width="4" stroke-linejoin="round"/><path d="M0 50 H44" stroke="${A}" stroke-width="4"/></g>
    ${T(330, 270, '?', { size: 160, fill: A, anchor: 'middle', weight: 300, mono: false, ls: 0 })}`),

  // Grade de planilha
  sheet: () => {
    const cells = [];
    for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) {
      const hi = r === 3 && c === 2;
      cells.push(`<rect x="${c * 176 + 4}" y="${r * 72 + 4}" width="168" height="64" rx="8" fill="${hi ? A : r === 0 ? S2 : S}" stroke="${hi ? A : 'none'}"/>`);
      if (r === 0) cells.push(T(c * 176 + 88, 48, 'ABCDE'[c], { size: 24, anchor: 'middle' }));
      else if (!hi && (r + c) % 3 !== 0) cells.push(`<rect x="${c * 176 + 26}" y="${r * 72 + 32}" width="${60 + ((r * 7 + c * 13) % 70)}" height="10" rx="5" fill="${F}"/>`);
    }
    cells.push(T(2 * 176 + 88, 3 * 72 + 48, '=SOMA(…)', { size: 24, anchor: 'middle', fill: 'var(--accent-ink)' }));
    return svg(510, cells.join(''));
  },

  // Fogo
  fire: () => {
    const flame = (x, y, s, o) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 C40 0 70 -28 70 -70 C70 -115 30 -140 20 -180 C0 -160 -10 -140 -10 -120 C-20 -130 -30 -140 -30 -160 C-50 -135 -70 -106 -70 -70 C-70 -28 -40 0 0 0Z" fill="none" stroke="${A}" stroke-width="${5 / s}" opacity="${o}"/>`;
    return svg(420, `${flame(444, 380, 1.9, 1)}${flame(180, 380, 1, .55)}${flame(720, 380, 1.15, .7)}${flame(60, 380, .6, .35)}${flame(840, 380, .55, .35)}<line x1="0" y1="392" x2="888" y2="392" stroke="${L}" stroke-width="3"/>`);
  },

  // Começar pequeno
  seed: () => {
    const sz = [70, 130, 210, 320];
    let x = 0;
    const g = sz.map((s, i) => { const r = `<rect x="${x}" y="${420 - s}" width="${s}" height="${s}" rx="${s * 0.16}" fill="${i === 0 ? A : 'none'}" stroke="${i === 0 ? A : M}" stroke-width="3" ${i ? 'stroke-dasharray="10 10"' : ''} opacity="${i ? 1 - i * 0.18 : 1}"/>`; x += s + 56; return r; }).join('');
    return svg(470, `${g}${T(35, 462, 'HOJE', { size: 22, anchor: 'middle', fill: A })}${T(888, 462, 'DEPOIS', { size: 22, anchor: 'end' })}`);
  },

  // Peças que encaixam
  puzzle: () => {
    const piece = 'M0 0 H110 a40 40 0 1 0 80 0 H300 V110 a40 40 0 1 1 0 80 V300 H0 Z';
    return svg(420, `<path d="${piece}" transform="translate(60 60)" fill="${S}" stroke="${L}" stroke-width="3"/><path d="M0 0 H300 V300 H190 a40 40 0 1 0 -80 0 H0 V190 a40 40 0 1 1 0 -80 Z" transform="translate(500 60)" fill="${A}" opacity=".92"/>${T(210, 410, 'SEU PROBLEMA', { size: 22, anchor: 'middle' })}${T(650, 410, 'A SOLUÇÃO', { size: 22, anchor: 'middle', fill: A })}`);
  },

  // Mapa com pin em Blumenau
  pin: () => {
    const contours = [0, 1, 2, 3, 4, 5].map((i) => `<path d="M-20 ${130 + i * 70} C180 ${60 + i * 80} 300 ${230 + i * 60} 520 ${150 + i * 70} S800 ${100 + i * 75} 920 ${180 + i * 62}" fill="none" stroke="${L}" stroke-width="2.5"/>`).join('');
    return svg(560, `${contours}<circle cx="444" cy="300" r="190" fill="none" stroke="${A}" stroke-width="2" opacity=".25"/><circle cx="444" cy="300" r="110" fill="none" stroke="${A}" stroke-width="2" opacity=".5"/><path d="M444 300 C444 300 360 220 360 160 a84 84 0 0 1 168 0 C528 220 444 300 444 300Z" fill="${A}"/><circle cx="444" cy="160" r="30" fill="var(--bg)"/><circle cx="444" cy="300" r="10" fill="#fff"/>${T(444, 540, '26°55′S  49°03′W', { size: 26, anchor: 'middle' })}`);
  },

  // Empresa conectada ao celular
  remote: () => svg(440, `
    <g color="${M}" transform="translate(30 90)">${icon('building').replace('<span class="ico ">', '').replace('</span>', '').replace('<svg ', '<svg width="260" height="260" stroke-width="1.1" ')}</g>
    <path d="M300 220 C420 80 480 80 590 200" fill="none" stroke="${A}" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"/>
    <g transform="translate(620 40)"><rect width="200" height="380" rx="40" fill="${S}" stroke="${A}" stroke-width="4"/><rect x="30" y="70" width="140" height="70" rx="14" fill="${A}" opacity=".85"/><rect x="30" y="160" width="140" height="22" rx="11" fill="${F}"/><rect x="30" y="200" width="100" height="22" rx="11" fill="${F}"/><rect x="30" y="250" width="140" height="80" rx="14" fill="none" stroke="${L}" stroke-width="3"/></g>`),

  // Lista com uma tarefa riscada
  erase: () => {
    const rows = ['Conferir planilha de pedidos', 'Copiar dados para o relatório', 'Responder “cadê meu pedido?”', 'Atualizar estoque à mão'];
    return svg(500, rows.map((t, i) => {
      const hit = i === 1;
      return `<g transform="translate(0 ${i * 120})"><rect width="888" height="96" rx="24" fill="${hit ? 'none' : S}" stroke="${hit ? A : L}" stroke-width="3" ${hit ? 'stroke-dasharray="10 10"' : ''}/><rect x="28" y="26" width="44" height="44" rx="12" fill="none" stroke="${hit ? A : M}" stroke-width="3"/>${hit ? `<path d="M38 48 l10 10 18-20" fill="none" stroke="${A}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}${T(100, 60, t, { size: 32, mono: false, ls: 0, fill: hit ? M : '#E6E6EA' })}${hit ? `<path d="M96 50 H560" stroke="${A}" stroke-width="5" stroke-linecap="round"/>` : ''}</g>`;
    }).join(''));
  },

  // Engrenagens: pequena move a grande
  gears: () => svg(520, `
    <path d="${gearPath(560, 270, 210, 16, 30)}" fill="${S}" stroke="${L}" stroke-width="3"/><circle cx="560" cy="270" r="80" fill="var(--bg)" stroke="${L}" stroke-width="3"/>
    <path d="${gearPath(200, 150, 82, 8, 26)}" fill="${A}"/><circle cx="200" cy="150" r="30" fill="var(--bg)"/>
    <path d="M150 330 a120 120 0 0 0 110 70" fill="none" stroke="${A}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 12"/>
    ${T(200, 480, 'PEQUENA AUTOMAÇÃO', { size: 22, anchor: 'middle', fill: A })}${T(560, 515, 'GRANDE PROBLEMA', { size: 22, anchor: 'middle' })}`),

  // Ampulheta
  hourglass: () => svg(560, `
    <rect x="304" y="10" width="280" height="26" rx="13" fill="${M}"/><rect x="304" y="524" width="280" height="26" rx="13" fill="${M}"/>
    <path d="M330 36 C330 170 430 220 430 280 C430 340 330 390 330 524 H558 C558 390 458 340 458 280 C458 220 558 170 558 36 Z" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M360 120 H528 C510 190 460 220 444 262 C428 220 378 190 360 120Z" fill="${A}" opacity=".35"/>
    <path d="M444 270 V470" stroke="${A}" stroke-width="3" stroke-dasharray="3 10"/>
    <path d="M350 524 C370 460 410 440 444 440 C478 440 518 460 538 524Z" fill="${A}"/>
    ${T(160, 290, 'R$', { size: 64, fill: F, anchor: 'middle', weight: 300, mono: false, ls: 0 })}${T(728, 290, 'h', { size: 64, fill: F, anchor: 'middle', weight: 300, mono: false, ls: 0 })}`),

  // Lista que vai sumindo
  fewer: () => svg(520, Array.from({ length: 6 }, (_, i) => `<g transform="translate(0 ${i * 86})" opacity="${1 - i * 0.16}"><rect x="0" y="0" width="56" height="56" rx="14" fill="none" stroke="${i < 2 ? A : M}" stroke-width="3"/>${i < 2 ? `<path d="M14 28 l10 10 18-20" fill="none" stroke="${A}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}<rect x="88" y="18" width="${700 - i * 70}" height="20" rx="10" fill="${i < 2 ? A : F}" opacity="${i < 2 ? 0.5 : 1}"/></g>`).join('')),

  // Ciclo que se rompe
  loop: () => svg(420, `
    <path d="M330 210 A150 150 0 1 1 330 209" fill="none" stroke="${M}" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/>
    <path d="M180 60 A150 150 0 0 1 320 140" fill="none" stroke="${M}" stroke-width="5"/><path d="M304 112 l18 30 -34 6" fill="none" stroke="${M}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M330 210 C420 210 480 210 560 160 S760 60 860 60" fill="none" stroke="${A}" stroke-width="6" stroke-linecap="round"/><path d="M830 34 l32 26 -32 26" fill="none" stroke="${A}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    ${T(180, 410, 'SEMPRE IGUAL', { size: 22, anchor: 'middle' })}${T(860, 160, 'OUTRO CAMINHO', { size: 22, anchor: 'end', fill: A })}`),

  // Interrogação gigante
  qmark: () => svg(560, `<text x="444" y="520" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="680" fill="none" stroke="${A}" stroke-width="3" opacity=".9">?</text>`),
};

export function art(name, { height } = {}) {
  const fn = ART[name];
  if (!fn) return '';
  return `<div class="art art-${name}" ${height ? `style="height:${height}px"` : ''}>${fn()}</div>`;
}
