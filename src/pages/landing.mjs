// Landing pages de serviço (/<slug>) e de segmento (/solucoes/<slug>). Mesma estrutura,
// conteúdo próprio de cada uma (src/data/servicos.mjs e src/data/segmentos.mjs).

import { site } from '../data/site.mjs';
import { projetoPorSlug } from '../data/projetos.mjs';
import { html, esc, texto, urlAbs, waAttrs, icone } from '../lib/util.mjs';
import { rotulo, migalhas, confianca, cardProjeto, listaProjetos, listaEtapas, faqLista, ctaFinal, relacionados, etiquetasProjeto } from '../lib/components.mjs';
import { orgRef } from '../lib/layout.mjs';

const blocoProduto = (p, d) => {
    if (!p) return '';
    if (p.estagio !== 'no-ar') {
        return html`<section class="escuro" id="produto" data-projeto="${p.slug}">
            <div class="container">
                <div class="em-dev surge">
                    <div class="em-dev-item">
                        ${etiquetasProjeto(p)}
                        <h2 class="h3">${p.nome} <span class="mono">${p.segmento}</span></h2>
                        <p>${p.resumo} Enquanto ele não fica pronto, construímos o sistema que a sua empresa precisa sob medida.</p>
                        <a class="btn btn-secundario btn-pequeno" ${waAttrs(p.wa, 'produto-' + p.slug)}>${icone('i-whats')}${p.ctaWa}</a>
                    </div>
                </div>
            </div>
        </section>`;
    }
    return html`<section class="escuro case" id="produto" data-projeto="${p.slug}" data-wa-secao="${esc(d.wa)}">
        <div class="container case-grid">
            <div class="surge">
                ${etiquetasProjeto(p)}
                ${rotulo(`${p.nome} · feito pela NativaCode`)}
                <h2>${p.h1}</h2>
                <p class="lead">${p.solucao}</p>
                <div class="selos" style="margin-top: 24px">${p.selos.map((s) => html`<span class="selo">${s}</span>`)}</div>
                <div class="case-ctas">
                    <a class="btn btn-primario" href="/projetos/${p.slug}" data-cta="estudo-${p.slug}">Ver o estudo de caso${icone('i-seta')}</a>
                    <a class="btn btn-secundario btn-loja" href="${p.link.href}" target="_blank" rel="noopener" data-cta="produto-${p.slug}">${p.link.rotulo}</a>
                </div>
            </div>
            <div class="case-visual surge" aria-hidden="true">
                ${p.imagens.slice(-2).map((i) => html`<div class="celular"><img src="${i.src}" alt="" width="540" height="1164" loading="lazy" decoding="async"></div>`)}
                <svg class="folha-fundo" style="color: var(--ciano)"><use href="#folha"/></svg>
            </div>
        </div>
    </section>`;
};

/**
 * @param {object} d     dados do serviço ou segmento
 * @param {'servico'|'segmento'} tipo
 */
export const landing = (d, tipo) => {
    const ehSegmento = tipo === 'segmento';
    const caminho = ehSegmento ? `/solucoes/${d.slug}` : `/${d.slug}`;
    const nome = ehSegmento ? d.nome : d.nome;
    const crumbs = ehSegmento
        ? [{ nome: 'Início', href: '/' }, { nome: 'Segmentos', href: '/solucoes' }, { nome: d.curto, href: caminho }]
        : [{ nome: 'Início', href: '/' }, { nome: 'Serviços', href: '/servicos' }, { nome: d.nome, href: caminho }];
    const produto = d.produto ? projetoPorSlug[d.produto] : null;
    const exemplos = ehSegmento ? [] : listaProjetos(d.projetos || []);
    const origem = (ehSegmento ? 'segmento-' : 'servico-') + d.slug;

    const corpo = html`
        <section class="hero hero-pagina escuro" data-wa-secao="${esc(d.wa)}">
            <div class="container">
                ${migalhas(crumbs)}
                <div class="hero-pagina-grid">
                    <div>
                        ${rotulo(d.rotulo)}
                        <h1>${d.h1}</h1>
                        <p class="lead">${d.lead}</p>
                        <div class="hero-ctas">
                            <a class="btn btn-primario" ${waAttrs(d.wa, origem + '-hero')}>${icone('i-whats')}${d.ctaWa || 'Quero conversar sobre isso'}</a>
                            <a class="btn btn-secundario" href="/diagnostico" data-cta="${origem}-diagnostico">Fazer o diagnóstico gratuito</a>
                        </div>
                        ${confianca()}
                    </div>
                </div>
            </div>
        </section>

        <section class="claro" id="dores" data-wa-secao="${esc(d.wa)}">
            <div class="container">
                <div class="surge">
                    ${rotulo('Isso acontece aí?')}
                    <h2>${ehSegmento ? 'O que trava o dia a dia' : 'Sinais de que está na hora'}</h2>
                </div>
                <ul class="lista-dores surge">
                    ${d.dores.map((x) => html`<li><h3>${x.t}</h3><p>${x.d}</p></li>`)}
                </ul>
            </div>
        </section>

        ${blocoProduto(produto, d)}

        <section class="escuro" id="solucoes">
            <div class="container">
                <div class="surge">
                    ${rotulo(produto && produto.estagio === 'no-ar' ? `O que o ${produto.nome} faz` : 'O que a gente constrói')}
                    <h2>${ehSegmento ? 'Como a tecnologia resolve' : 'O que dá para fazer'} <span class="destaque">na sua empresa.</span></h2>
                </div>
                <div class="solucoes-grid">
                    ${d.solucoes.map((x) => html`<article class="solucao surge">${icone('i-check-fino')}<div><h3>${x.t}</h3><p>${x.d}</p></div></article>`)}
                </div>
                ${d.destaqueCalculadora && html`<a class="faixa-diagnostico faixa-escura surge" href="/#calculadora" data-cta="${origem}-calculadora">
                    <span class="faixa-icone">${icone('i-grafico')}</span>
                    <span class="faixa-texto"><span class="mono">Calculadora</span><b>Quanto custa o seu processo manual por ano?</b></span>
                    <span class="faixa-seta">${icone('i-seta')}</span>
                </a>`}
            </div>
        </section>

        <section class="claro" id="beneficios">
            <div class="container">
                <div class="surge">
                    ${rotulo('O que muda')}
                    <h2>O resultado que importa <span class="destaque">para o seu negócio.</span></h2>
                </div>
                <div class="beneficios-grid surge">
                    ${d.beneficios.map((x, i) => html`<div class="beneficio"><span class="num mono">0${i + 1}</span><h3>${x.t}</h3><p>${x.d}</p></div>`)}
                </div>
            </div>
        </section>

        ${exemplos.length > 0 && html`<section class="escuro" id="exemplos">
            <div class="container">
                <div class="surge">
                    ${rotulo('Na prática')}
                    <h2>Projetos nossos <span class="destaque">que usam isso.</span></h2>
                </div>
                <div class="projetos-grid">${exemplos.map(cardProjeto)}</div>
            </div>
        </section>`}

        <section class="${exemplos.length > 0 ? 'claro' : 'escuro'}" id="como-funciona">
            <div class="container">
                <div class="surge">
                    ${rotulo('Como funciona')}
                    <h2>Seis etapas, <span class="destaque">com prazo em cada uma.</span></h2>
                </div>
                ${listaEtapas({ compacto: true })}
                <p class="etapas-nota surge">A reunião inicial é sem custo e sem compromisso. <a href="/#como-funciona">Veja o processo completo</a>.</p>
            </div>
        </section>

        <section class="${exemplos.length > 0 ? 'escuro' : 'claro'}" id="faq">
            <div class="container faq-grid">
                <div class="faq-lado surge">
                    ${rotulo('Dúvidas')}
                    <h2>Perguntas sobre ${ehSegmento ? d.curto.toLowerCase() : d.nome.toLowerCase()}.</h2>
                    <p class="lead">Outras dúvidas sobre preço, prazo e garantia estão na <a href="/#faq">página inicial</a>.</p>
                </div>
                ${faqLista(d.faq)}
            </div>
        </section>

        ${relacionados(d.relacionados, exemplos.length > 0 ? 'claro' : 'escuro')}

        ${ctaFinal({ waMsg: d.wa, origem, segmento: ehSegmento ? d.curto : '' })}
`;

    const schema = [
        {
            '@type': 'Service',
            '@id': urlAbs(caminho) + '#servico',
            name: texto(nome),
            serviceType: texto(d.rotulo),
            description: texto(d.descricao),
            provider: orgRef,
            areaServed: [{ '@type': 'City', name: 'Blumenau' }, { '@type': 'State', name: 'Santa Catarina' }, { '@type': 'Country', name: 'Brasil' }],
            url: urlAbs(caminho),
            ...(ehSegmento ? { audience: { '@type': 'BusinessAudience', name: texto(d.nome) } } : {}),
        },
        {
            '@type': 'FAQPage',
            '@id': urlAbs(caminho) + '#faq',
            mainEntity: d.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: texto(f.a) } })),
        },
    ];

    return {
        caminho,
        titulo: d.titulo,
        descricao: d.descricao,
        tipo: ehSegmento ? 'segmento' : 'servico',
        slug: d.slug,
        waMsg: d.wa,
        migalhas: crumbs,
        corpo,
        schema,
    };
};
