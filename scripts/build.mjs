#!/usr/bin/env node
// Gera o site estático a partir de src/. Sem dependências: `node scripts/build.mjs`.
//
// Saída (na raiz, publicada pelo Cloudflare como antes):
//   index.html, 404.html, <serviço>.html, solucoes/<segmento>.html, projetos/<projeto>.html,
//   servicos.html, solucoes.html, projetos.html, diagnostico.html, privacidade.html,
//   assets/js/*.js, sitemap.xml e llms.txt.
//
// Analytics: defina as variáveis abaixo no ambiente ou num arquivo .env (fora do git)
// antes de rodar o build. Sem nenhuma, o site não carrega rastreamento nem mostra aviso de cookies.
//   NC_GTM_ID=GTM-XXXXXXX
//   NC_GA4_ID=G-XXXXXXXXXX
//   NC_GOOGLE_ADS_ID=AW-XXXXXXXXX
//   NC_GOOGLE_ADS_CONVERSOES=whatsapp_click:AbCdEf,contact_form_submit:GhIjKl
//   NC_META_PIXEL_ID=000000000000000

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const ler = (p) => readFileSync(join(RAIZ, p), 'utf8');
const gravar = (p, conteudo) => {
    const destino = join(RAIZ, p);
    mkdirSync(dirname(destino), { recursive: true });
    writeFileSync(destino, conteudo);
};

// .env simples (CHAVE=valor por linha). Variáveis já definidas no ambiente têm prioridade.
if (existsSync(join(RAIZ, '.env'))) {
    for (const linha of ler('.env').split('\n')) {
        const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
        if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
    }
}

const env = (k) => (process.env[k] || '').trim();
const validos = {
    NC_GTM_ID: /^GTM-[A-Z0-9]+$/,
    NC_GA4_ID: /^G-[A-Z0-9]+$/,
    NC_GOOGLE_ADS_ID: /^AW-\d+$/,
    NC_META_PIXEL_ID: /^\d{6,20}$/,
};
for (const [k, re] of Object.entries(validos)) {
    if (env(k) && !re.test(env(k))) {
        console.error(`✗ ${k}="${env(k)}" não parece um ID válido. Confira o valor.`);
        process.exit(1);
    }
}
const adsConversoes = Object.fromEntries(
    env('NC_GOOGLE_ADS_CONVERSOES').split(',').map((p) => p.split(':').map((s) => s.trim())).filter((p) => p.length === 2 && p[0] && p[1]),
);
const publico = {
    ...(env('NC_GTM_ID') && { gtm: env('NC_GTM_ID') }),
    ...(env('NC_GA4_ID') && { ga4: env('NC_GA4_ID') }),
    ...(env('NC_GOOGLE_ADS_ID') && { ads: env('NC_GOOGLE_ADS_ID') }),
    ...(Object.keys(adsConversoes).length && { adsConversoes }),
    ...(env('NC_META_PIXEL_ID') && { metaPixel: env('NC_META_PIXEL_ID') }),
};
const analytics = { ativo: Boolean(publico.gtm || publico.ga4 || publico.ads || publico.metaPixel), publico };

// CSS: um arquivo-fonte, inline em cada página (evita requisição bloqueante na primeira visita)
const css = ler('src/css/site.css')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();

// JS: copiado para assets/js com hash na URL (o cache de /assets/* é de 1 dia)
const assets = {};
for (const nome of ['site.js', 'analytics.js', 'diagnostico.js']) {
    const codigo = ler(`src/js/${nome}`);
    const hash = createHash('sha1').update(codigo).digest('hex').slice(0, 8);
    gravar(`assets/js/${nome}`, codigo);
    assets[nome] = `/assets/js/${nome}?v=${hash}`;
}

const ctx = { css, assets, analytics };

const { layout } = await import('../src/lib/layout.mjs');
const { home } = await import('../src/pages/home.mjs');
const { landing } = await import('../src/pages/landing.mjs');
const { projeto } = await import('../src/pages/projeto.mjs');
const { diagnostico } = await import('../src/pages/diagnostico.mjs');
const hubs = await import('../src/pages/hubs.mjs');
const { servicos } = await import('../src/data/servicos.mjs');
const { segmentos } = await import('../src/data/segmentos.mjs');
const { projetos } = await import('../src/data/projetos.mjs');
const { site, condicoes } = await import('../src/data/site.mjs');
const { urlAbs } = await import('../src/lib/util.mjs');

const paginas = [
    ['index.html', home()],
    ['servicos.html', hubs.paginaServicos()],
    ['solucoes.html', hubs.paginaSegmentos()],
    ['projetos.html', hubs.paginaProjetos()],
    ['diagnostico.html', diagnostico()],
    ['privacidade.html', hubs.paginaPrivacidade({ analytics: analytics.ativo })],
    ['404.html', hubs.pagina404()],
    ...servicos.map((s) => [`${s.slug}.html`, landing(s, 'servico')]),
    ...segmentos.map((s) => [`solucoes/${s.slug}.html`, landing(s, 'segmento')]),
    ...projetos.filter((p) => !p.semPagina).map((p) => [`projetos/${p.slug}.html`, projeto(p)]),
];

for (const [arquivo, pagina] of paginas) gravar(arquivo, layout(ctx, pagina));

// Sitemap: todas as páginas indexáveis
const imagensPorCaminho = {
    '/': [site.ogImage, site.fundador.foto],
    ...Object.fromEntries(projetos.filter((p) => !p.semPagina).map((p) => [`/projetos/${p.slug}`, p.imagens.map((i) => i.src)])),
};
const prioridade = (c) => (c === '/' ? '1.0' : c.split('/').length === 2 ? '0.8' : '0.7');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${paginas
    .map(([, p]) => p)
    .filter((p) => !p.robots)
    .map((p) => `  <url>
    <loc>${urlAbs(p.caminho)}</loc>
    <lastmod>${site.atualizado}</lastmod>
    <priority>${prioridade(p.caminho)}</priority>${(imagensPorCaminho[p.caminho] || []).map((i) => `
    <image:image><image:loc>${urlAbs(i)}</image:loc></image:image>`).join('')}
  </url>`)
    .join('\n')}
</urlset>
`;
gravar('sitemap.xml', sitemap);

// llms.txt: resumo do site para assistentes de IA, a partir dos mesmos dados
const llms = `# NativaCode

> Software house de Blumenau (SC), Brasil. Desenvolve aplicativos iOS e Android, sistemas web, SaaS, sites, integrações e automações sob medida para empresas que querem crescer, do varejo à indústria. Atende presencialmente em Blumenau e no Vale do Itajaí e online no Brasil todo. Slogan: "${site.slogan}".

Fundador: ${site.fundador.nome}, desenvolve software há ${site.fundador.anosExperiencia}. O cliente fala direto com quem desenvolve o sistema.

## Serviços

${servicos.map((s) => `- [${s.nome}](${urlAbs('/' + s.slug)}): ${s.beneficio}`).join('\n')}
- Consultoria tecnológica: a reunião inicial, sem custo, avalia se vale a pena um sistema novo, um sistema pronto, uma integração ou só arrumar o processo.

## Segmentos

${segmentos.map((s) => `- [${s.nome}](${urlAbs('/solucoes/' + s.slug)})`).join('\n')}

## Como funciona

1. Diagnóstico: reunião inicial sem custo e sem compromisso, presencial, por chamada ou WhatsApp.
2. Planejamento: o que entra na primeira versão e como o sistema conversa com o que a empresa já usa.
3. Proposta por escrito com preço fechado em até 48h.
4. Desenvolvimento: primeira versão funcionando em ${condicoes.primeiraVersao}.
5. Entrega com treinamento e ${condicoes.garantiaDias} dias de garantia contra erros no que foi construído.
6. Evolução: suporte mensal ou por chamado.

Ferramenta gratuita: [diagnóstico de digitalização](${urlAbs('/diagnostico')}), com nível de maturidade digital e estimativa de horas economizáveis.

## Preço

Não há tabela. O preço é fechado antes de começar e pago por etapa entregue. Vai de uma automação pontual, a partir de ${condicoes.precoMinimo}, a sistemas que rodam a operação inteira, orçados depois da conversa. Sistema sob medida não tem mensalidade de licença. O código e os dados pertencem ao cliente, e os dados são tratados conforme a LGPD. A NativaCode assina acordo de confidencialidade (NDA) quando o cliente pede. Todo projeto tem contrato e nota fiscal.

## Produtos próprios

${projetos.map((p) => `### ${p.nome} (${p.estagio === 'no-ar' ? 'no ar' : 'em desenvolvimento'})

${p.resumo} Segmento: ${p.segmento}.
${p.semPagina ? '' : `
- [Estudo de caso](${urlAbs('/projetos/' + p.slug)})
- [${p.link.rotulo}](${p.link.href})${(p.lojas || []).map((l) => `\n- [${l.rotulo}](${l.href})`).join('')}
`}`).join('\n')}
## Contato

- [WhatsApp ${site.telefoneExibicao}](https://wa.me/${site.whatsapp})
- E-mail: ${site.email}
- [Site](${site.url})
`;
gravar('llms.txt', llms);

console.log(`✓ ${paginas.length} páginas, sitemap.xml e llms.txt gerados`);
console.log(`  analytics: ${analytics.ativo ? Object.keys(publico).join(', ') : 'desligado (nenhum NC_*_ID definido)'}`);
