#!/usr/bin/env node
// Gera calendario-editorial.json e calendario-editorial.md a partir de src/data (inclui edições salvas).
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT } from './lib/static.mjs';
import { FILES, pad } from './lib/exporter.mjs';

const camp = JSON.parse(await readFile(join(ROOT, 'src/data/campanha.json'), 'utf8'));
const ovr = JSON.parse(await readFile(join(ROOT, 'src/data/overrides.json'), 'utf8').catch(() => '{}'));
const pub = JSON.parse(await readFile(join(ROOT, 'src/data/publicacao.json'), 'utf8'));
const plain = (s) => String(s ?? '').replace(/\*/g, '');
const SKIP = ['icon', 'badgeIcon', 'leftLabel', 'rightLabel'];
function texto(fields) {
  const out = [];
  const walk = (v, k) => {
    if (SKIP.includes(k)) return;
    if (typeof v === 'string') { if (v.trim()) out.push(plain(v)); }
    else if (Array.isArray(v)) v.forEach((x) => (Array.isArray(x) ? out.push(plain(x.filter((y, j) => j === 0 || / /.test(y) || /[A-Z0-9R$×]/.test(y)).join(' ').trim())) : walk(x)));
    else if (v && typeof v === 'object') Object.entries(v).forEach(([kk, vv]) => walk(vv, kk));
  };
  walk(fields);
  return out.filter(Boolean);
}
const wa = (i) => (i.mensagem ? `${i.url}?text=${encodeURIComponent(i.mensagem)}` : i.url);
function recurso(i) {
  if (!i) return null;
  if (i.type === 'enquete') return { tipo: 'Enquete', pergunta: i.pergunta, opcoes: i.options };
  if (i.type === 'perguntas') return { tipo: 'Caixa de perguntas', texto: i.prompt };
  return { tipo: 'Link', url: wa(i), mensagem_whatsapp: i.mensagem || null };
}

const dias = camp.dias.map((d) => ({
  dia: d.dia,
  semana: d.semana,
  semana_titulo: camp.semanas[d.semana - 1].titulo,
  tema: d.tema,
  objetivo: d.objetivo,
  publicacao: pub.horario,
  stories: d.stories.map((s, i) => {
    const fields = { ...s.fields, ...(ovr[s.id] || {}) };
    return {
      id: s.id, ordem: i + 1, funcao: pub.rotulos[s.role], arquivo: `exports/dia-${pad(d.dia)}/${FILES[i]}`,
      layout: s.template + (s.variant ? `/${s.variant}` : ''),
      texto: texto(fields), recurso_interativo: recurso(s.interaction),
      orientacao: s.apoio || null, imagem_real: s.needs || null,
    };
  }),
}));
const json = { campanha: camp.campanha, mensagem_central: camp.mensagem, slogan: camp.slogan, formato: 'PNG 1080 x 1920 (9:16), 3 Stories por dia, 30 dias', semanas: camp.semanas, instrucoes: pub.geral, regras: pub.regras, dias };
await writeFile(join(ROOT, 'calendario-editorial.json'), JSON.stringify(json, null, 2) + '\n');

let md = `# Calendário editorial — ${camp.campanha}\n\n> ${camp.mensagem}\n\n**Formato:** 90 Stories (3 por dia, 30 dias), PNG 1080 × 1920.  \n**Slogan:** ${camp.slogan}  \n**Horário:** ${pub.horario}\n\n## Como publicar\n\n${pub.geral.map((x, i) => `${i + 1}. ${x}`).join('\n')}\n\n## Regras comerciais\n\n${pub.regras.map((x) => `- ${x}`).join('\n')}\n\n## Materiais que dependem de imagens reais\n\n${dias.flatMap((d) => d.stories.filter((s) => s.imagem_real).map((s) => `- **Dia ${pad(d.dia)} · story ${s.ordem}** — ${s.imagem_real}`)).join('\n')}\n`;
for (const w of camp.semanas) {
  md += `\n---\n\n## Semana ${w.n} — ${w.titulo}\n\n_${w.objetivo}_\n`;
  for (const d of dias.filter((x) => x.semana === w.n)) {
    md += `\n### Dia ${pad(d.dia)} — ${d.tema}\n\n**Objetivo:** ${d.objetivo}\n\n| # | Função | Texto da arte | Recurso | Arquivo |\n|---|---|---|---|---|\n`;
    for (const s of d.stories) {
      const r = s.recurso_interativo;
      const rec = !r ? '—' : r.tipo === 'Enquete' ? `Enquete: “${r.pergunta}” (${r.opcoes.join(' / ')})` : r.tipo === 'Caixa de perguntas' ? `Caixa de perguntas: “${r.texto}”` : `Link: ${r.url}`;
      md += `| ${s.ordem} | ${s.funcao} | ${s.texto.join(' · ').replace(/\|/g, '/')} | ${rec.replace(/\|/g, '/')} | \`${s.arquivo}\` |\n`;
    }
    const notes = d.stories.filter((s) => s.orientacao || s.imagem_real);
    if (notes.length) md += `\n${notes.map((s) => [s.orientacao && `- **Story ${s.ordem}:** ${s.orientacao}`, s.imagem_real && `- **Imagem real (story ${s.ordem}):** ${s.imagem_real}`].filter(Boolean).join('\n')).join('\n')}\n`;
  }
}
await writeFile(join(ROOT, 'calendario-editorial.md'), md);
console.log('✓ calendario-editorial.json e calendario-editorial.md');
