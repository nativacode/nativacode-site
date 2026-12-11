#!/usr/bin/env node
// Stories e capas de destaque dos projetos da NativaCode para o Instagram.
// Gera PNGs 1080×1920 com o Chrome em modo headless: `node nativacode-brand/10-instagram/gerar.mjs`
// (opcional: só um projeto → `node .../gerar.mjs aprovabox`).
//
// Para mudar texto, nome ou print, edite PROJETOS abaixo e rode de novo.
// Área segura do story: o Instagram cobre ~250px no topo e ~340px embaixo. Nada importante fica ali.

import { mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const AQUI = dirname(fileURLToPath(import.meta.url));
const SITE = join(AQUI, '..', '..');
const ASSETS = 'file://' + join(SITE, 'assets');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const PROJETOS = [
    {
        slug: 'navega-facil',
        nome: 'Navega Fácil',
        segmento: 'Gestão de marinas',
        logo: 'navega-facil.svg',
        frase: 'Agenda, pátio, combustível e caixa da marina <em>num sistema só.</em>',
        capaPrint: 'navega-home.webp',
        problema: {
            titulo: 'Sua marina ainda roda no <em>caderno e no WhatsApp?</em>',
            itens: [
                'Agendamento por telefone, um cliente de cada vez.',
                'Combustível e produtos que saem do pátio sem entrar na conta.',
                'Sistema que trava bem na hora do movimento.',
            ],
        },
        recursos: {
            titulo: 'Uma visão para <em>cada pessoa da marina.</em>',
            itens: [
                ['O cliente', 'agenda pelo app, já vendo a previsão do tempo'],
                ['O pátio', 'registra descida e subida com fotos'],
                ['Lavação e giro', 'e consumo lançados na hora'],
                ['O gestor', 'fecha o caixa em PIX, cartão ou dinheiro'],
                ['Sem internet', 'o app continua funcionando'],
            ],
            print: 'navega-operacional.webp',
        },
        hoje: {
            titulo: 'Na App Store <em>e no Google Play.</em>',
            selos: ['App Store', 'Google Play', 'Desktop no contrato'],
            chamada: 'Tem uma marina?',
            texto: 'Chama a gente no direct ou no WhatsApp que a gente mostra o sistema.',
            link: 'navegafácil.com',
        },
    },
    {
        slug: 'aprovabox',
        nome: 'AprovaBox',
        segmento: 'Orçamentos para oficinas',
        logo: 'aprovabox.svg',
        frase: 'Do orçamento no bloquinho ao <em>aprovado pelo WhatsApp.</em>',
        capaPrint: 'aprovabox-cliente.webp',
        problema: {
            titulo: 'Orçamento parado é <em>dinheiro parado.</em>',
            itens: [
                'Orçamento no bloquinho ou numa mensagem solta.',
                'Cliente recusa tudo quando o valor fica alto.',
                '“Eu não autorizei isso” na hora de pagar.',
            ],
        },
        recursos: {
            titulo: 'O cliente aprova <em>pelo celular dele.</em>',
            itens: [
                ['Item a item', 'o cliente aprova o urgente e deixa o resto'],
                ['Foto e prioridade', 'em cada item do orçamento'],
                ['Comprovante', 'com data, hora e aparelho'],
                ['Pix', 'já com o valor aprovado'],
                ['Estoque', 'com baixa automática'],
            ],
            print: 'aprovabox-painel.webp',
        },
        hoje: {
            titulo: 'No ar, <em>no celular da oficina.</em>',
            selos: ['iPhone e Android', 'Sem baixar da loja'],
            chamada: 'Tem uma oficina?',
            texto: 'Chama a gente no direct ou no WhatsApp que a gente mostra o sistema.',
            link: 'aprovabox.nativacode.com.br',
        },
    },
    {
        slug: 'larfinance',
        nome: 'LarFinance',
        segmento: 'Finanças da casa',
        logo: 'larfinance.svg',
        frase: 'Quanto tem, quanto está comprometido e quanto falta pagar, <em>sem planilha.</em>',
        capaPrint: null, // sem print ainda: a capa usa os números do produto
        problema: {
            titulo: 'A planilha da casa <em>só uma pessoa entende?</em>',
            itens: [
                'Contas fixas, parcelas e cartão espalhados em lugares diferentes.',
                'Ninguém sabe ao certo quem pagou o quê.',
                'A surpresa só aparece quando chega a fatura.',
            ],
        },
        recursos: {
            titulo: 'O dinheiro da casa <em>num lugar só.</em>',
            itens: [
                ['Contas da casa', 'com responsável e divisão entre os moradores'],
                ['Cartões', 'com faturas e parcelas, sem contar o gasto duas vezes'],
                ['Lembretes', 'de vencimento no app e por e&#8209;mail'],
                ['Projeção', 'de 3, 6 e 12 meses'],
                ['Fechamento do mês', 'em PDF'],
            ],
            print: null,
        },
        hoje: {
            titulo: 'Funciona no celular <em>e no computador.</em>',
            selos: ['Web app', 'Meu financeiro', 'Nossa casa'],
            chamada: 'Quer um sistema assim?',
            texto: 'A NativaCode desenvolve sistemas sob medida para empresas. Chama a gente no direct ou no WhatsApp.',
            link: 'nativacode.com.br',
        },
    },
];

const FOLHA = '<svg viewBox="40 4 20 21" class="folha"><path d="M42 23 C42 14 47 8 57 6 C58 15 53 21 42 23 Z" fill="currentColor"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" class="check"><path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// N do logo em contorno, para o fundo dos slides claros (mesma ideia dos posts do feed)
const N_CONTORNO = '<svg class="n-fundo" viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="0.6"><rect x="8" y="10" width="14" height="46" rx="3"/><path d="M8 13 Q8 10 11 10 H19 Q22 10 24 13 L56 53 Q57 56 54 56 H45 Q42 56 40 53 Z"/><rect x="42" y="26" width="14" height="30" rx="3"/></g></svg>';

const CSS = `
@font-face { font-family: Sora; font-weight: 300; src: url('${ASSETS}/fonts/sora-300.woff2'); }
@font-face { font-family: Sora; font-weight: 400; src: url('${ASSETS}/fonts/sora-400.woff2'); }
@font-face { font-family: Sora; font-weight: 600; src: url('${ASSETS}/fonts/sora-600.woff2'); }
@font-face { font-family: Mono; font-weight: 400; src: url('${ASSETS}/fonts/jbmono-400.woff2'); }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1080px; height: 1920px; overflow: hidden; }
body { font-family: Sora, sans-serif; font-weight: 300; -webkit-font-smoothing: antialiased; position: relative; }
.escuro { background: #0C0F15; color: #fff;
  background-image: linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
  background-size: 72px 72px; background-position: -1px -1px; }
.claro { background: #F6F7F9; color: #121620; }
.area { position: absolute; left: 96px; right: 96px; top: 250px; bottom: 360px; display: flex; flex-direction: column; }
.topo { display: flex; justify-content: space-between; align-items: center; margin-bottom: 72px; }
.topo img { height: 44px; }
.passo { font-family: Mono; font-size: 26px; letter-spacing: .2em; opacity: .55; }
.rotulo { font-family: Mono; font-size: 28px; letter-spacing: .24em; text-transform: uppercase; color: #14FFEC; display: flex; align-items: center; gap: 16px; margin-bottom: 36px; }
.claro .rotulo { color: #08766D; }
.folha { width: 24px; height: 24px; flex: none; }
h1 { font-weight: 600; letter-spacing: -.03em; line-height: 1.04; }
h2 { font-weight: 600; font-size: 84px; letter-spacing: -.03em; line-height: 1.08; }
em { font-style: normal; color: #14FFEC; }
.claro em { color: #0B8C82; }
.marca-nome { font-size: 150px; margin-bottom: 18px; }
.seg { font-family: Mono; font-size: 30px; letter-spacing: .18em; text-transform: uppercase; color: #A3ACB9; margin-bottom: 48px; }
.frase { font-size: 52px; font-weight: 400; line-height: 1.22; letter-spacing: -.015em; max-width: 15em; }
.lista { list-style: none; display: grid; gap: 34px; margin-top: 64px; }
.lista li { display: flex; gap: 26px; font-size: 44px; line-height: 1.3; font-weight: 400; }
.lista .check { width: 44px; height: 44px; flex: none; margin-top: 6px; color: #0B8C82; }
.escuro .lista .check { color: #14FFEC; }
.recursos li { font-size: 38px; font-weight: 300; color: #C9D0DA; }
.recursos li b { color: #fff; font-weight: 600; }
.celular { position: absolute; width: 560px; padding: 20px; border-radius: 80px; background: #1B2130; box-shadow: 0 0 0 2px rgba(255,255,255,.08), 0 60px 120px -30px rgba(0,0,0,.8), 0 0 220px -40px rgba(20,255,236,.25); }
.celular img { width: 100%; border-radius: 60px; display: block; }
.celular::before { content: ''; position: absolute; top: 36px; left: 50%; width: 130px; height: 34px; transform: translateX(-50%); background: #1B2130; border-radius: 40px; }
.folha-grande { position: absolute; color: #14FFEC; opacity: .07; }
.n-fundo { position: absolute; color: #9CEDE5; width: 1300px; left: -300px; top: 1060px; opacity: .6; }
.selos { display: flex; flex-wrap: wrap; gap: 18px; margin-top: 56px; }
.selo { font-family: Mono; font-size: 28px; letter-spacing: .14em; text-transform: uppercase; padding: 16px 26px; border-radius: 999px; border: 2px solid rgba(20,255,236,.45); color: #14FFEC; }
.cta { margin-top: auto; padding: 56px; border-radius: 40px; background: #14FFEC; color: #0C0F15; }
.cta b { display: block; font-size: 64px; letter-spacing: -.03em; line-height: 1.05; margin-bottom: 18px; }
.cta p { font-size: 36px; line-height: 1.35; font-weight: 400; }
.cta .link { margin-top: 30px; font-family: Mono; font-size: 28px; letter-spacing: .1em; display: grid; gap: 10px; border-top: 2px solid rgba(12,15,21,.2); padding-top: 26px; }
.etiqueta { font-family: Mono; font-size: 24px; letter-spacing: .16em; text-transform: uppercase; padding: 10px 18px; border-radius: 10px; border: 2px solid rgba(255,255,255,.18); color: #A3ACB9; display: inline-block; margin-bottom: 40px; align-self: flex-start; }
.blocos { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; margin-top: auto; }
.bloco { padding: 34px; border-radius: 30px; background: #121620; border: 2px solid rgba(255,255,255,.08); }
.bloco span { display: block; font-family: Mono; font-size: 24px; letter-spacing: .14em; text-transform: uppercase; color: #14FFEC; margin-bottom: 14px; }
.bloco p { font-size: 34px; font-weight: 400; line-height: 1.25; }
/* Capa de destaque: o Instagram recorta um círculo no centro */
.capa { background: #F6F7F9; display: grid; place-items: center; }
.capa img { width: 520px; height: 520px; object-fit: contain; }
`;

const pagina = (classe, corpo) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>${CSS}</style></head><body class="${classe}">${corpo}</body></html>`;
const topo = (escuro, n) => `<div class="topo"><img src="${escuro ? ASSETS + '/brand/logo.svg' : 'file://' + join(tmp, 'logo-claro.svg')}" alt=""><span class="passo">${n} / 4</span></div>`;
const rotulo = (t) => `<div class="rotulo">${FOLHA}${t}</div>`;

const slides = (p) => [
    // 1. Capa
    pagina('escuro', `
        <svg viewBox="40 4 20 21" class="folha-grande" style="width:900px;right:-260px;top:120px"><path d="M42 23 C42 14 47 8 57 6 C58 15 53 21 42 23 Z" fill="currentColor"/></svg>
        <div class="area">
            ${topo(true, 1)}
            <span class="etiqueta">Produto NativaCode</span>
            <h1 class="marca-nome">${p.nome}</h1>
            <div class="seg">${p.segmento}</div>
            <p class="frase">${p.frase}</p>
            ${p.capaPrint ? '' : `<div class="blocos">${p.recursos.itens.slice(0, 4).map(([t, d]) => `<div class="bloco"><span>${t}</span><p>${d.replace(/^./, (c) => c.toUpperCase())}</p></div>`).join('')}</div>`}
        </div>
        ${p.capaPrint ? `<div class="celular" style="left:260px;top:1180px;transform:rotate(-4deg)"><img src="${ASSETS}/img/${p.capaPrint}"></div>` : ''}`),
    // 2. Problema
    pagina('claro', `
        ${N_CONTORNO}
        <div class="area">
            ${topo(false, 2)}
            ${rotulo('01 · O problema')}
            <h2>${p.problema.titulo}</h2>
            <ul class="lista">${p.problema.itens.map((i) => `<li>${CHECK}<span>${i}</span></li>`).join('')}</ul>
        </div>`),
    // 3. O que faz
    pagina('escuro', `
        <div class="area">
            ${topo(true, 3)}
            ${rotulo('02 · O que faz')}
            <h2 style="font-size:72px">${p.recursos.titulo}</h2>
            <ul class="lista recursos" style="${p.recursos.print ? 'max-width:560px;gap:28px' : ''}">${p.recursos.itens.map(([t, d]) => `<li>${CHECK}<span><b>${t}</b> ${d}</span></li>`).join('')}</ul>
        </div>
        ${p.recursos.print ? `<div class="celular" style="width:430px;padding:16px;border-radius:64px;right:-40px;top:880px;transform:rotate(5deg)"><img src="${ASSETS}/img/${p.recursos.print}" style="border-radius:48px"></div>` : ''}`),
    // 4. Onde está + chamada
    pagina('escuro', `
        <svg viewBox="40 4 20 21" class="folha-grande" style="width:760px;left:-240px;top:420px"><path d="M42 23 C42 14 47 8 57 6 C58 15 53 21 42 23 Z" fill="currentColor"/></svg>
        <div class="area">
            ${topo(true, 4)}
            ${rotulo('03 · Onde está')}
            <h2>${p.hoje.titulo}</h2>
            <div class="selos">${p.hoje.selos.map((s) => `<span class="selo">${s}</span>`).join('')}</div>
            <div class="cta">
                <b>${p.hoje.chamada}</b>
                <p>${p.hoje.texto}</p>
                <div class="link"><span>${p.hoje.link}</span><span>(47) 92006-9763</span></div>
            </div>
        </div>`),
];

// Capa do destaque: a logo do próprio produto, centralizada (o Instagram recorta um círculo no meio)
const capa = (p) => pagina('capa', `<img src="file://${join(AQUI, 'logos', p.logo)}" alt="">`);

const tmp = join(tmpdir(), 'nc-instagram');
rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp, { recursive: true });

// Logo para fundo claro (tinta + ciano escuro), gerado a partir do logo do site
writeFileSync(join(tmp, 'logo-claro.svg'), readFileSync(join(SITE, 'assets/brand/logo.svg'), 'utf8').replaceAll('#FFFFFF', '#121620').replaceAll('#14FFEC', '#0B8C82'));

const render = (htmlStr, destino) => {
    const arq = join(tmp, destino.replace(/[\/]/g, '_') + '.html');
    writeFileSync(arq, htmlStr);
    mkdirSync(dirname(destino), { recursive: true });
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files', '--virtual-time-budget=3000', '--window-size=1080,1920', `--screenshot=${destino}`, 'file://' + arq], { stdio: 'pipe' });
};

const filtro = process.argv[2];
for (const p of PROJETOS.filter((x) => !filtro || x.slug === filtro)) {
    const pasta = join(AQUI, p.slug);
    slides(p).forEach((s, i) => render(s, join(pasta, `story-${i + 1}.png`)));
    if (p.logo) render(capa(p), join(AQUI, 'capas-destaque', `${p.slug}.png`));
    console.log(`✓ ${p.nome}: 4 stories${p.logo ? ' + capa' : ' (sem capa: falta a logo)'}`);
}
