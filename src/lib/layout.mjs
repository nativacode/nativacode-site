// Documento HTML completo. Todas as páginas passam por aqui.

import { site, waPadrao } from '../data/site.mjs';
import { html, esc, texto, urlAbs } from './util.mjs';
import { sprite, header, footer, waFlutuante, bannerConsentimento } from './components.mjs';

/** JSON para dentro de <script>: escapa < para não fechar a tag. */
const jsonSeguro = (v) => JSON.stringify(v).replace(/</g, '\\u003c');

/** Nó mínimo da empresa para páginas internas (a home tem o nó completo). */
export const orgRef = { '@id': urlAbs('/') + '#empresa' };

/**
 * @param {object} ctx   contexto do build: css, assets (com hash), analytics (config)
 * @param {object} p     página: caminho, titulo, descricao, corpo, schema[], waMsg,
 *                       tipo/slug (para o analytics), robots, scripts[], preloads[]
 */
export const layout = (ctx, p) => {
    const url = urlAbs(p.caminho);
    const waMsg = p.waMsg || waPadrao;
    const ogTitulo = p.ogTitulo || p.titulo;
    const analyticsAtivo = Boolean(ctx.analytics.ativo);

    const grafo = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebPage',
                '@id': url + '#pagina',
                url,
                name: texto(p.titulo),
                description: texto(p.descricao),
                inLanguage: 'pt-BR',
                isPartOf: { '@id': urlAbs('/') + '#site' },
                about: orgRef,
                dateModified: site.atualizado,
                ...(p.migalhas ? { breadcrumb: { '@id': url + '#migalhas' } } : {}),
            },
            ...(p.migalhas
                ? [{
                      '@type': 'BreadcrumbList',
                      '@id': url + '#migalhas',
                      itemListElement: p.migalhas.map((m, i) => ({
                          '@type': 'ListItem',
                          position: i + 1,
                          name: texto(m.nome),
                          item: urlAbs(m.href),
                      })),
                  }]
                : []),
            ...(p.schema || []),
        ],
    };

    return html`<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(texto(p.titulo))}</title>
    <meta name="description" content="${esc(texto(p.descricao))}">
    ${p.robots ? html`<meta name="robots" content="${p.robots}">` : html`<link rel="canonical" href="${url}">`}
    <meta name="theme-color" content="#0C0F15">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="pt_BR">
    <meta property="og:site_name" content="NativaCode">
    <meta property="og:title" content="${esc(texto(ogTitulo))}">
    <meta property="og:description" content="${esc(texto(p.descricao))}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${urlAbs(site.ogImage)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="NativaCode: sistemas, apps e automações sob medida. Blumenau/SC.">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(texto(ogTitulo))}">
    <meta name="twitter:description" content="${esc(texto(p.descricao))}">
    <meta name="twitter:image" content="${urlAbs(site.ogImage)}">
    <meta name="geo.region" content="BR-SC">
    <meta name="geo.placename" content="Blumenau">
    <link rel="alternate" type="text/plain" href="/llms.txt" title="Resumo do site para LLMs">
    <link rel="icon" href="/assets/brand/favicon.svg" type="image/svg+xml">
    <link rel="icon" href="/assets/brand/favicon-32.png" sizes="32x32" type="image/png">
    <link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png">
    <link rel="preload" href="/assets/fonts/sora-600.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/sora-300.woff2" as="font" type="font/woff2" crossorigin>
    ${(p.preloads || []).map((src) => html`<link rel="preload" href="${src}" as="image" type="image/webp" media="(min-width: 1021px)">`)}
    <script>document.documentElement.classList.add('js');window.NC=${jsonSeguro(ctx.analytics.publico)};</script>
    <style>${ctx.css}</style>
    <script type="application/ld+json">${jsonSeguro(grafo)}</script>
</head>
<body data-tipo-pagina="${p.tipo || 'pagina'}" data-slug="${p.slug || ''}">
    <a class="pular" href="#conteudo">Pular para o conteúdo</a>
    ${sprite()}
    ${header(waMsg)}
    <main id="conteudo">
${p.corpo}
    </main>
    ${footer({ analytics: analyticsAtivo })}
    ${waFlutuante(waMsg)}
    ${analyticsAtivo && bannerConsentimento()}
    <script src="${ctx.assets['analytics.js']}" defer></script>
    <script src="${ctx.assets['site.js']}" defer></script>
    ${(p.scripts || []).map((s) => html`<script src="${ctx.assets[s]}" defer></script>`)}
</body>
</html>
`;
};
