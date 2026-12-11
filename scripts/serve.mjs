#!/usr/bin/env node
// Servidor local que imita o Cloudflare (assets com html_handling "auto-trailing-slash"):
//   /pagina        → pagina.html
//   /pasta/        → pasta/index.html
//   /pagina.html   → redireciona para /pagina
//   não encontrado → 404.html com status 404
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORTA = Number(process.env.PORT) || 4321;
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml' };
const bloqueados = /^\/(src|scripts|node_modules|nativacode-brand|documentos|\.)/;

const existe = async (p) => { try { return (await stat(p)).isFile(); } catch { return false; } };

createServer(async (req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    if (bloqueados.test(url)) { res.writeHead(404); return res.end(); }
    if (url.endsWith('.html')) {
        const limpo = url.replace(/(index)?\.html$/, '');
        res.writeHead(307, { location: limpo || '/' });
        return res.end();
    }
    const base = join(RAIZ, normalize(url));
    const candidatos = url.endsWith('/') ? [join(base, 'index.html')] : [base, base + '.html'];
    for (const c of candidatos) {
        if (await existe(c)) {
            res.writeHead(200, { 'content-type': tipos[extname(c)] || 'application/octet-stream' });
            return res.end(await readFile(c));
        }
    }
    res.writeHead(404, { 'content-type': tipos['.html'] });
    res.end(await readFile(join(RAIZ, '404.html')));
}).listen(PORTA, () => console.log(`http://localhost:${PORTA}`));
