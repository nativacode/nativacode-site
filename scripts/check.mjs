#!/usr/bin/env node
// Verificações do site gerado (rode depois do build): `node scripts/check.mjs`.
// Sem dependências: análise por expressões regulares, suficiente para o HTML que nós mesmos geramos.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const IGNORAR = new Set(['node_modules', '.git', 'src', 'scripts', 'nativacode-brand', 'documentos', '.claude']);

const htmls = [];
const andar = (dir) => {
    for (const n of readdirSync(dir)) {
        if (IGNORAR.has(n)) continue;
        const p = join(dir, n);
        if (statSync(p).isDirectory()) andar(p);
        else if (n.endsWith('.html')) htmls.push(p);
    }
};
andar(RAIZ);

const erros = [];
const avisos = [];
const erro = (arq, msg) => erros.push(`${relative(RAIZ, arq)}: ${msg}`);
const aviso = (arq, msg) => avisos.push(`${relative(RAIZ, arq)}: ${msg}`);

/** Caminho do site → arquivo, com as mesmas regras do Cloudflare (auto-trailing-slash). */
const arquivoDe = (caminho) => {
    if (caminho === '/' || caminho === '') return join(RAIZ, 'index.html');
    const base = join(RAIZ, caminho);
    if (caminho.endsWith('/')) return existsSync(join(base, 'index.html')) ? join(base, 'index.html') : null;
    if (existsSync(base) && statSync(base).isFile()) return base;
    if (existsSync(base + '.html')) return base + '.html';
    return null;
};

const idsDe = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const cacheIds = new Map();
const idsDoArquivo = (arq) => {
    if (!cacheIds.has(arq)) cacheIds.set(arq, idsDe(readFileSync(arq, 'utf8')));
    return cacheIds.get(arq);
};

const semTags = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const decodificar = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const arq of htmls) {
    const html = readFileSync(arq, 'utf8');
    const e404 = arq.endsWith('404.html');

    // <head>
    const titulo = html.match(/<title>([^<]*)<\/title>/)?.[1] || '';
    if (!titulo) erro(arq, 'sem <title>');
    else if (decodificar(titulo).length > 70) aviso(arq, `title com ${decodificar(titulo).length} caracteres (ideal até 70): "${decodificar(titulo)}"`);
    const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '';
    if (!desc) erro(arq, 'sem meta description');
    else if (decodificar(desc).length > 165 || decodificar(desc).length < 70) aviso(arq, `meta description com ${decodificar(desc).length} caracteres (ideal 70 a 165)`);
    if (!e404 && !/<link rel="canonical" href="https:\/\/nativacode\.com\.br\/[^"]*">/.test(html)) erro(arq, 'sem canonical');
    if (!/<html lang="pt-BR">/.test(html)) erro(arq, 'sem lang="pt-BR"');
    if (!/<meta property="og:image"/.test(html)) erro(arq, 'sem og:image');

    // JSON-LD
    for (const m of html.matchAll(/<script type="application\/(?:ld\+)?json"[^>]*>([\s\S]*?)<\/script>/g)) {
        try { JSON.parse(m[1]); } catch (e) { erro(arq, 'JSON inválido em <script>: ' + e.message); }
    }

    // Headings
    const corpo = html.replace(/<script[\s\S]*?<\/script>/g, '');
    const h1s = corpo.match(/<h1[\s>]/g) || [];
    if (h1s.length !== 1) erro(arq, `${h1s.length} <h1> (deve ter 1)`);
    let anterior = 0;
    for (const m of corpo.matchAll(/<h([1-6])[\s>]/g)) {
        const nivel = Number(m[1]);
        if (anterior && nivel > anterior + 1) erro(arq, `heading pula de h${anterior} para h${nivel}`);
        anterior = nivel;
    }

    // IDs duplicados
    const ids = [...corpo.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
    if (dup.length) erro(arq, 'ids duplicados: ' + [...new Set(dup)].join(', '));

    // Imagens
    for (const m of corpo.matchAll(/<img\b[^>]*>/g)) {
        if (!/\salt="/.test(m[0])) erro(arq, 'imagem sem alt: ' + m[0].slice(0, 80));
        if (!/\swidth="/.test(m[0]) || !/\sheight="/.test(m[0])) aviso(arq, 'imagem sem width/height (layout shift): ' + m[0].slice(0, 80));
    }

    // Links
    for (const m of corpo.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
        const attrs = m[1];
        const href = decodificar(attrs.match(/\shref="([^"]*)"/)?.[1] ?? '');
        if (!href) { erro(arq, 'link sem href: ' + semTags(m[2]).slice(0, 50)); continue; }
        if (!semTags(m[2]) && !/aria-label="/.test(attrs) && !/<img[^>]+alt="[^"]+"/.test(m[2])) erro(arq, `link sem texto acessível: ${href}`);
        if (/target="_blank"/.test(attrs) && !/rel="[^"]*noopener/.test(attrs)) erro(arq, `target=_blank sem rel=noopener: ${href}`);
        if (href.startsWith('#')) {
            if (href.length > 1 && !ids.includes(href.slice(1))) erro(arq, `âncora inexistente: ${href}`);
        } else if (href.startsWith('/')) {
            const [caminho, ancora] = href.split('?')[0].split('#');
            const alvo = arquivoDe(caminho);
            if (!alvo) erro(arq, `link interno quebrado: ${href}`);
            else if (ancora && alvo.endsWith('.html') && !idsDoArquivo(alvo).has(ancora)) erro(arq, `âncora inexistente: ${href}`);
            if (/\.html($|[#?])/.test(caminho)) aviso(arq, `link com .html (use a URL limpa): ${href}`);
        } else if (href.startsWith('https://wa.me/')) {
            if (!/^https:\/\/wa\.me\/(5547920069763)?\?text=/.test(href)) erro(arq, `link de WhatsApp fora do padrão: ${href.slice(0, 60)}`);
        }
    }

    // Recursos internos (src/href de assets)
    for (const m of html.matchAll(/\s(?:src|href|srcset)="(\/[^"#]+)"/g)) {
        const caminho = m[1].split('?')[0].split(' ')[0];
        if (!arquivoDe(caminho)) erro(arq, `recurso inexistente: ${m[1]}`);
    }

    // Formulários: todo campo precisa de rótulo
    for (const m of corpo.matchAll(/<(input|textarea|select)\b([^>]*)>/g)) {
        if (/type="hidden"/.test(m[2])) continue;
        const id = m[2].match(/\sid="([^"]+)"/)?.[1];
        const antes = corpo.slice(Math.max(0, m.index - 400), m.index);
        const dentroDeLabel = antes.lastIndexOf('<label') > antes.lastIndexOf('</label>');
        if (!dentroDeLabel && !(id && corpo.includes(`for="${id}"`)) && !/aria-label="/.test(m[2])) erro(arq, `campo sem rótulo: <${m[1]}${m[2].slice(0, 60)}>`);
    }

    // Botões precisam de type fora de formulários
    for (const m of corpo.matchAll(/<button\b([^>]*)>/g)) {
        if (!/\stype="/.test(m[1])) aviso(arq, 'button sem type');
    }
}

// Sitemap
const sitemap = readFileSync(join(RAIZ, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>https:\/\/nativacode\.com\.br(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
for (const l of locs) if (!arquivoDe(l)) erros.push(`sitemap.xml: URL sem página: ${l}`);
const paginasIndexaveis = htmls.filter((h) => !h.endsWith('404.html'));
if (locs.length !== paginasIndexaveis.length) avisos.push(`sitemap.xml: ${locs.length} URLs para ${paginasIndexaveis.length} páginas`);

// Sintaxe dos scripts
for (const js of readdirSync(join(RAIZ, 'src/js'))) {
    try { execFileSync(process.execPath, ['--check', join(RAIZ, 'src/js', js)], { stdio: 'pipe' }); }
    catch (e) { erros.push(`src/js/${js}: ${e.stderr.toString().split('\n').slice(0, 4).join(' ')}`); }
}

// Arquivos internos não podem ser publicados
const ignore = readFileSync(join(RAIZ, '.assetsignore'), 'utf8');
for (const p of ['src', 'scripts', 'package.json', '.env']) if (!ignore.split('\n').some((l) => l.trim() === p || l.trim() === p + '/')) erros.push(`.assetsignore: falta "${p}" (seria publicado)`);

console.log(`${htmls.length} páginas verificadas, ${locs.length} URLs no sitemap`);
avisos.forEach((a) => console.log('  aviso  ' + a));
erros.forEach((e) => console.log('  ERRO   ' + e));
if (erros.length) { console.log(`\n✗ ${erros.length} erro(s)`); process.exit(1); }
console.log(`✓ nenhum erro${avisos.length ? `, ${avisos.length} aviso(s)` : ''}`);
