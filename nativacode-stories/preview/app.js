// Painel de visualização e organização da campanha.
import { loadCampaign } from '../src/data/load.js';

const DRAFT_KEY = 'nc-stories-drafts';
const PUB_KEY = 'nc-stories-publicados';
const WEEK_KEY = 'nc-stories-semana';
const FILES = ['01-atencao.png', '02-desenvolvimento.png', '03-interacao.png'];
const pad = (n) => String(n).padStart(2, '0');
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = (s) => String(s ?? '').replace(/\*/g, '');
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

const PUB = await (await fetch('../src/data/publicacao.json')).json();
const ORIGINAL = await (await fetch('../src/data/campanha.json', { cache: 'no-store' })).json();
let camp, saved = {}, bust = Date.now();
let state = { week: store.get(WEEK_KEY, 1), open: null };

async function reload() {
  camp = await loadCampaign({ draft: true });
  saved = await (await fetch('../src/data/overrides.json', { cache: 'no-store' })).json().catch(() => ({}));
}
await reload();

const drafts = () => store.get(DRAFT_KEY, {});
const published = () => store.get(PUB_KEY, {});
const origStory = (id) => ORIGINAL.dias.flatMap((d) => d.stories).find((s) => s.id === id);
const findStory = (id) => { for (const d of camp.dias) { const i = d.stories.findIndex((s) => s.id === id); if (i >= 0) return { day: d, story: d.stories[i], n: i + 1 }; } };

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2400); }
async function copy(text, what = 'Texto') { try { await navigator.clipboard.writeText(text); toast(`${what} copiado`); } catch { prompt('Copie o texto:', text); } }

// Texto corrido de uma story (para legenda, acessibilidade ou respostas).
function storyText(s) {
  const out = [];
  const walk = (v, k) => {
    if (['icon', 'badgeIcon', 'leftLabel', 'rightLabel'].includes(k)) return;
    if (typeof v === 'string') out.push(plain(v));
    else if (Array.isArray(v)) v.forEach((x) => (Array.isArray(x) ? out.push(plain(x[0])) : walk(x)));
    else if (v && typeof v === 'object') Object.entries(v).forEach(([kk, vv]) => walk(vv, kk));
  };
  walk(s.fields);
  return out.filter(Boolean).join('\n');
}
function waLink(i) { return i.mensagem ? `${i.url}?text=${encodeURIComponent(i.mensagem)}` : i.url; }
function interactionText(s) {
  const i = s.interaction; if (!i) return '';
  if (i.type === 'enquete') return `Enquete\nPergunta: ${i.pergunta}\nOpções: ${i.options.join(' / ')}`;
  if (i.type === 'perguntas') return `Caixa de perguntas\nTexto: ${i.prompt}`;
  if (i.type === 'link') return `Figurinha de link\nURL: ${waLink(i)}`;
  return '';
}

/* ---------- Topo, semanas e progresso ---------- */
function renderProgress() {
  const p = published(); const n = Object.values(p).filter(Boolean).length;
  $('#progress').innerHTML = `<div class="pg-bar"><span style="width:${(n / 90) * 100}%"></span></div><span><b>${n}</b>/90 publicados</span>`;
}
function renderWeeks() {
  const p = published();
  $('#weeks').innerHTML = camp.semanas.map((w) => {
    const ids = camp.dias.filter((d) => d.semana === w.n).flatMap((d) => d.stories.map((s) => s.id));
    const done = ids.filter((id) => p[id]).length;
    return `<button class="wk ${state.week === w.n ? 'on' : ''}" data-week="${w.n}"><span>Semana ${w.n}</span><b>${esc(w.titulo)}</b><i>${done}/${ids.length}</i></button>`;
  }).join('') + `<button class="wk ${state.week === 0 ? 'on' : ''}" data-week="0"><span>Visão geral</span><b>Todos os 30 dias</b><i>90</i></button>`;
  const w = camp.semanas.find((x) => x.n === state.week);
  $('#week-intro').innerHTML = w ? `<p><span>Objetivo da semana</span>${esc(w.objetivo)}</p>` : `<p><span>Mensagem central</span>${esc(camp.mensagem)}</p>`;
}
$('#weeks').addEventListener('click', (e) => { const b = e.target.closest('[data-week]'); if (!b) return; state.week = +b.dataset.week; store.set(WEEK_KEY, state.week); render(); window.scrollTo({ top: 0 }); });

/* ---------- Dias ---------- */
function badges(s) {
  const out = [];
  const d = drafts()[s.id], sv = saved[s.id];
  if (s.interaction) out.push(`<span class="bd bd-${s.interaction.type}">${PUB.interacoes[s.interaction.type]}</span>`);
  if (s.needs) out.push(`<span class="bd bd-real" title="${esc(s.needs)}">${/OBRIGAT/.test(s.needs) ? 'Precisa de foto real' : 'Usa imagem real'}</span>`);
  if (d) out.push(`<span class="bd bd-draft">Rascunho</span>`); else if (sv) out.push(`<span class="bd bd-edit">Editado</span>`);
  return out.join('');
}
function card(day, s, n) {
  const p = published()[s.id];
  const d = drafts()[s.id];
  const thumb = d
    ? `<div class="thumb live"><iframe loading="lazy" src="../src/story.html?dia=${day.dia}&s=${n}&draft=1" tabindex="-1"></iframe></div>`
    : `<img class="thumb" loading="lazy" src="../exports/dia-${pad(day.dia)}/${FILES[n - 1]}?v=${bust}" alt="Dia ${day.dia}, story ${n}" onerror="this.outerHTML='<div class=&quot;thumb missing&quot;>PNG ainda não exportado<br><code>npm run exportar</code></div>'">`;
  return `<article class="card ${p ? 'is-pub' : ''}" data-id="${s.id}">
    <button class="thumb-btn" data-open="${s.id}" aria-label="Abrir story">${thumb}</button>
    <div class="c-meta"><span class="c-role">${pad(n)} · ${PUB.rotulos[s.role]}</span><div class="c-badges">${badges(s)}</div></div>
    <div class="c-actions">
      <label class="pub"><input type="checkbox" data-pub="${s.id}" ${p ? 'checked' : ''}> Publicado</label>
      <a class="ic" href="../exports/dia-${pad(day.dia)}/${FILES[n - 1]}" download="dia-${pad(day.dia)}-${FILES[n - 1]}" title="Baixar PNG">PNG</a>
      <button class="ic" data-copy="${s.id}" title="Copiar textos">Copiar</button>
    </div>
  </article>`;
}
function dayBlock(day) {
  const p = published(); const done = day.stories.filter((s) => p[s.id]).length;
  const inter = day.stories.find((s) => s.interaction);
  return `<section class="day ${done === 3 ? 'done' : ''}" id="dia-${day.dia}">
    <header class="d-head">
      <div class="d-num"><span>Dia</span><b>${pad(day.dia)}</b></div>
      <div class="d-info"><h3>${esc(day.tema)}</h3><p>${esc(day.objetivo)}</p>${inter ? `<p class="d-int">Story 3 usa: <b>${PUB.interacoes[inter.interaction.type]}</b></p>` : ''}</div>
      <div class="d-actions"><span class="d-done">${done}/3</span><button class="btn small" data-copyday="${day.dia}">Copiar textos</button><a class="btn small" href="/api/zip?dia=${day.dia}">ZIP do dia</a></div>
    </header>
    <div class="d-cards">${day.stories.map((s, i) => card(day, s, i + 1)).join('')}</div>
  </section>`;
}
function render() {
  renderProgress(); renderWeeks();
  const dias = state.week ? camp.dias.filter((d) => d.semana === state.week) : camp.dias;
  $('#days').innerHTML = dias.map(dayBlock).join('');
  document.querySelectorAll('.thumb.live').forEach((t) => liveRO.observe(t));
}
// Miniaturas ao vivo (stories com rascunho) acompanham a largura do cartão.
const liveRO = new ResizeObserver((entries) => entries.forEach((e) => { const f = e.target.querySelector('iframe'); if (f) f.style.transform = `scale(${e.contentRect.width / 1080})`; }));
$('#days').addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]'); if (o) return openModal(o.dataset.open);
  const c = e.target.closest('[data-copy]'); if (c) { const { story } = findStory(c.dataset.copy); return copy([storyText(story), interactionText(story)].filter(Boolean).join('\n\n')); }
  const cd = e.target.closest('[data-copyday]'); if (cd) {
    const day = camp.dias.find((d) => d.dia === +cd.dataset.copyday);
    return copy(`DIA ${pad(day.dia)} — ${day.tema}\n\n` + day.stories.map((s, i) => `Story ${i + 1} (${PUB.rotulos[s.role]})\n${storyText(s)}${s.interaction ? '\n\n' + interactionText(s) : ''}`).join('\n\n---\n\n'), 'Textos do dia');
  }
});
$('#days').addEventListener('change', (e) => {
  const id = e.target.dataset.pub; if (!id) return;
  const p = published(); p[id] = e.target.checked; store.set(PUB_KEY, p);
  e.target.closest('.card').classList.toggle('is-pub', e.target.checked);
  renderProgress(); renderWeeks();
  const sec = e.target.closest('.day'); const n = sec.querySelectorAll('[data-pub]:checked').length;
  sec.querySelector('.d-done').textContent = `${n}/3`; sec.classList.toggle('done', n === 3);
});

/* ---------- Modal de story ---------- */
const modal = $('#modal');
function iframeSrc() { const { day, n } = findStory(state.open); return `../src/story.html?dia=${day.dia}&s=${n}&draft=1${$('#m-guides').checked ? '&guides=1' : ''}&t=${Date.now()}`; }
function refreshFrame() { $('#m-iframe').src = iframeSrc(); }

// Formulário gerado a partir dos campos editáveis.
function fieldsForm(fields) {
  const rows = [];
  const add = (path, label, value) => rows.push(`<label class="f-row"><span>${esc(label)}</span><textarea data-path="${esc(JSON.stringify(path))}" rows="${Math.min(5, Math.max(1, Math.ceil(value.length / 42)))}">${esc(value)}</textarea></label>`);
  const NAMES = { title: 'Título', highlight: 'Destaque', sub: 'Texto de apoio', text: 'Texto', lead: 'Abertura', closing: 'Fechamento', items: 'Itens', steps: 'Etapas', pre: 'Antes do número', value: 'Número', unit: 'Unidade', tag: 'Etiqueta', eyebrow: 'Sobretítulo', before: 'Antes', after: 'Depois', label: 'Rótulo', question: 'Pergunta', answer: 'Resposta', badge: 'Selo', chips: 'Etiquetas', tags: 'Etiquetas', files: 'Arquivos', result: 'Resultado', rows: 'Linhas da conta', minus: 'Menos', plus: 'Mais', definition: 'Definição', term: 'Termo', phonetic: 'Divisão silábica', klass: 'Classe', negatives: 'Negativas', name: 'Nome', role: 'Função', quote: 'Citação', sign: 'Assinatura', number: 'Número', numberLabel: 'Legenda do número', slogan: 'Slogan', contact: 'Contato', from: 'Origem', to: 'Destino', middle: 'Etapas do meio', note: 'Observação', top: 'Frase de cima', bottom: 'Frase de baixo', caption: 'Legenda', closing1: 'Fechamento 1', closing2: 'Fechamento 2', leftLabel: 'Rótulo esquerdo', rightLabel: 'Rótulo direito' };
  const walk = (v, path, label) => {
    const key = path[path.length - 1];
    if (['icon', 'badgeIcon'].includes(key)) return;
    if (typeof v === 'string') return add(path, label, v);
    if (Array.isArray(v)) return v.forEach((x, i) => {
      if (Array.isArray(x)) x.forEach((y, j) => { if (typeof y === 'string' && !(j > 0 && /^[a-z]+$/.test(y) && y.length < 14)) add([...path, i, j], `${label} ${i + 1}${x.length > 2 ? '.' + (j + 1) : ''}`, y); });
      else walk(x, [...path, i], `${label} ${i + 1}`);
    });
    if (v && typeof v === 'object') Object.entries(v).forEach(([k, vv]) => walk(vv, [...path, k], `${label ? label + ' · ' : ''}${NAMES[k] || k}`));
  };
  Object.entries(fields).forEach(([k, v]) => walk(v, [k], NAMES[k] || k));
  return rows.join('');
}
function setPath(obj, path, val) { let o = obj; path.slice(0, -1).forEach((k) => (o = o[k])); o[path[path.length - 1]] = val; }

function openModal(id) {
  state.open = id;
  const { day, story, n } = findStory(id);
  $('#m-kicker').textContent = `Dia ${pad(day.dia)} · Story ${n} · ${PUB.rotulos[story.role]}`;
  $('#m-title').textContent = day.tema;
  $('#m-form').innerHTML = fieldsForm(story.fields);
  $('#m-status').textContent = drafts()[id] ? 'Há edições em rascunho. Salve para regravar o PNG.' : '';
  $('#tab-pub').innerHTML = pubPanel(day, story, n);
  refreshFrame();
  if (!modal.open) modal.showModal();
}
function pubPanel(day, s, n) {
  const i = s.interaction;
  const box = (title, text, copyLabel) => `<div class="pbox"><div class="pbox-h"><b>${title}</b>${text ? `<button class="btn small" data-c="${esc(text)}">${copyLabel || 'Copiar'}</button>` : ''}</div>${text ? `<pre>${esc(text)}</pre>` : ''}</div>`;
  let html = `<ol class="steps">
    <li>Baixe o PNG <b>${FILES[n - 1]}</b> do dia ${pad(day.dia)} e envie ao celular sem compressão.</li>
    <li>Publique como Story na ordem ${n} de 3, sem filtros nem zoom.</li>`;
  if (i?.type === 'enquete') html += `<li>Adicione a figurinha <b>Enquete</b> sobre a área reservada (abaixo de "Vote aqui").</li>`;
  if (i?.type === 'perguntas') html += `<li>Adicione a figurinha <b>Perguntas</b> sobre a área reservada (abaixo de "Responda aqui").</li>`;
  if (i?.type === 'link') html += `<li>Adicione a figurinha <b>Link</b> sobre a área reservada e cole a URL abaixo.</li>`;
  html += `<li>Marque como publicado no painel.</li></ol>`;
  if (i?.type === 'enquete') html += box('Pergunta da enquete', i.pergunta) + box('Opções', i.options.join('\n'));
  if (i?.type === 'perguntas') html += box('Texto da caixa de perguntas', i.prompt);
  if (i?.type === 'link') html += box('URL da figurinha de link', waLink(i)) + (i.mensagem ? `<p class="hint">Mensagem que chega pronta no WhatsApp: “${esc(i.mensagem)}”</p>` : '');
  if (s.apoio) html += box('Orientação para respostas', s.apoio);
  if (s.needs) html += `<div class="pbox warn"><div class="pbox-h"><b>Imagem real</b></div><p>${esc(s.needs)}</p></div>`;
  html += box('Texto do story (acessibilidade / legenda)', storyText(s));
  html += `<p class="hint">${esc(PUB.horario)}</p>`;
  return html;
}
$('#tab-pub').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) copy(b.dataset.c); });

let typing;
$('#m-form').addEventListener('input', () => {
  const { story } = findStory(state.open);
  const f = structuredClone(story.fields);
  for (const ta of $('#m-form').querySelectorAll('textarea')) setPath(f, JSON.parse(ta.dataset.path), ta.value);
  const d = drafts(); d[state.open] = f; store.set(DRAFT_KEY, d);
  story.fields = f;
  $('#m-status').textContent = 'Rascunho salvo neste navegador. Salve para regravar o PNG.';
  clearTimeout(typing); typing = setTimeout(refreshFrame, 350);
});
$('#m-guides').addEventListener('change', refreshFrame);
$('#m-close').onclick = () => modal.close();
modal.addEventListener('close', () => { state.open = null; render(); });
modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
document.querySelectorAll('.tabs button').forEach((b) => (b.onclick = () => {
  document.querySelectorAll('.tabs button').forEach((x) => x.classList.toggle('on', x === b));
  $('#tab-edit').classList.toggle('hidden', b.dataset.tab !== 'edit');
  $('#tab-pub').classList.toggle('hidden', b.dataset.tab !== 'pub');
}));
function step(dir) {
  const ids = camp.dias.flatMap((d) => d.stories.map((s) => s.id));
  const i = ids.indexOf(state.open); const next = ids[(i + dir + ids.length) % ids.length];
  openModal(next);
}
$('#m-prev').onclick = () => step(-1);
$('#m-next').onclick = () => step(1);
document.addEventListener('keydown', (e) => { if (!modal.open || e.target.tagName === 'TEXTAREA') return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

$('#m-save').onclick = async () => {
  const id = state.open; const { day, story, n } = findStory(id);
  const btn = $('#m-save'); btn.disabled = true; $('#m-status').textContent = 'Salvando e exportando PNG…';
  try {
    const orig = origStory(id).fields;
    const same = JSON.stringify(orig) === JSON.stringify(story.fields);
    await api('/api/overrides', { [id]: same ? null : story.fields });
    await api('/api/export', { items: [{ dia: day.dia, s: n }] });
    const d = drafts(); delete d[id]; store.set(DRAFT_KEY, d);
    await reload(); bust = Date.now();
    $('#m-status').textContent = `✓ Salvo. exports/dia-${pad(day.dia)}/${FILES[n - 1]} atualizado.`;
    toast('PNG reexportado');
  } catch (err) { $('#m-status').textContent = 'Erro: ' + err.message + ' (o painel precisa estar rodando com npm run painel)'; }
  btn.disabled = false;
};
$('#m-png').onclick = async () => {
  const { day, story, n } = findStory(state.open);
  $('#m-status').textContent = 'Gerando PNG…';
  try {
    const r = await fetch('/api/render', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dia: day.dia, s: n, id: story.id, fields: story.fields }) });
    if (!r.ok) throw new Error(await r.text());
    const url = URL.createObjectURL(await r.blob());
    Object.assign(document.createElement('a'), { href: url, download: `dia-${pad(day.dia)}-${FILES[n - 1]}` }).click();
    $('#m-status').textContent = '✓ PNG baixado (1080 × 1920).';
  } catch (err) { $('#m-status').textContent = 'Erro ao gerar PNG: ' + err.message; }
};
$('#m-reset').onclick = async () => {
  const id = state.open;
  if (!confirm('Restaurar o texto original deste story? As edições salvas e o rascunho serão descartados.')) return;
  const d = drafts(); delete d[id]; store.set(DRAFT_KEY, d);
  try { if (saved[id]) { await api('/api/overrides', { [id]: null }); const { day, n } = findStory(id); await api('/api/export', { items: [{ dia: day.dia, s: n }] }); bust = Date.now(); } } catch {}
  await reload(); openModal(id); toast('Texto original restaurado');
};
async function api(path, body) {
  const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || r.statusText);
  return r.json();
}

/* ---------- Instruções ---------- */
$('#btn-help').onclick = () => {
  $('#help-body').innerHTML = `<p class="lead">${esc(PUB.horario)}</p><h4>Passo a passo</h4><ol>${PUB.geral.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><h4>Regras comerciais</h4><ul>${PUB.regras.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  <h4>Materiais que dependem de imagens reais</h4><ul>${camp.dias.flatMap((d) => d.stories.filter((s) => s.needs).map((s, i) => `<li><b>Dia ${pad(d.dia)} · ${s.id.slice(-2)}</b> — ${esc(s.needs)}</li>`)).join('')}</ul>
  <h4>Comandos</h4><pre>npm install\nnpm run painel\nnpm run exportar\nnpm run exportar -- --dia 5\nnpm run zip\nnpm run qa</pre>`;
  $('#help').showModal();
};
$('#help-close').onclick = () => $('#help').close();
$('#btn-zip-all').addEventListener('click', () => toast('Gerando ZIP da campanha…'));

render();
