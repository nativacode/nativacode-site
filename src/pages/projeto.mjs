// Estudo de caso (/projetos/<slug>). Estrutura reutilizável: contexto, desafio, solução,
// funcionalidades, benefícios, imagens, resultados (só os medidos) e CTA.

import { servicoPorSlug } from '../data/servicos.mjs';
import { rotuloTipo, rotuloEstagio } from '../data/projetos.mjs';
import { html, esc, texto, urlAbs, waAttrs, icone } from '../lib/util.mjs';
import { rotulo, migalhas, etiquetasProjeto, ctaFinal, relacionados } from '../lib/components.mjs';
import { orgRef } from '../lib/layout.mjs';

export const projeto = (p) => {
    const caminho = `/projetos/${p.slug}`;
    const crumbs = [{ nome: 'Início', href: '/' }, { nome: 'Projetos', href: '/projetos' }, { nome: p.nome, href: caminho }];
    const origem = 'projeto-' + p.slug;
    const medidos = p.resultados && p.resultados.length > 0;

    const corpo = html`
        <section class="hero hero-pagina escuro" data-wa-secao="${esc(p.wa)}" data-projeto="${p.slug}">
            <div class="container">
                ${migalhas(crumbs)}
                <div class="case-grid caso-hero">
                    <div>
                        ${etiquetasProjeto(p)}
                        ${rotulo(`Estudo de caso · ${p.segmento}`)}
                        <h1>${p.h1}</h1>
                        <p class="lead">${p.resumo}</p>
                        <div class="hero-ctas">
                            <a class="btn btn-primario" href="${p.link.href}" target="_blank" rel="noopener" data-cta="produto-${p.slug}">${p.link.rotulo}${icone('i-seta')}</a>
                            ${(p.lojas || []).map((l) => html`<a class="btn btn-secundario btn-loja" href="${l.href}" target="_blank" rel="noopener" data-cta="loja-${p.slug}">${l.rotulo}</a>`)}
                        </div>
                    </div>
                    <div class="case-visual" aria-hidden="true">
                        ${p.imagens.slice(0, 2).map((i) => html`<div class="celular"><img src="${i.src}" alt="" width="540" height="1164" decoding="async"></div>`)}
                        <svg class="folha-fundo" style="color: var(--ciano)"><use href="#folha"/></svg>
                    </div>
                </div>
            </div>
        </section>

        <section class="claro caso">
            <div class="container caso-grid">
                <aside class="caso-ficha surge" aria-label="Ficha do projeto">
                    <dl>
                        <div><dt class="mono">Tipo</dt><dd>${rotuloTipo[p.tipo]}</dd></div>
                        <div><dt class="mono">Situação</dt><dd>${rotuloEstagio[p.estagio]}</dd></div>
                        <div><dt class="mono">Segmento</dt><dd><a href="/solucoes/${p.segmentoSlug}">${p.segmento}</a></dd></div>
                        <div><dt class="mono">Serviços</dt><dd>${p.servicos.map((s) => servicoPorSlug[s]).filter(Boolean).map((s, i) => html`${i ? ', ' : ''}<a href="/${s.slug}">${s.nome}</a>`)}</dd></div>
                        <div><dt class="mono">Tecnologia</dt><dd>${p.tecnologia.join(', ')}</dd></div>
                    </dl>
                </aside>
                <div class="caso-texto">
                    <div class="caso-bloco surge">
                        <h2><span class="mono">01</span> Contexto</h2>
                        <p>${p.contexto}</p>
                    </div>
                    <div class="caso-bloco surge">
                        <h2><span class="mono">02</span> Desafio</h2>
                        <ul class="lista-check">${p.desafio.map((x) => html`<li>${icone('i-check-fino')}<span>${x}</span></li>`)}</ul>
                    </div>
                    <div class="caso-bloco surge">
                        <h2><span class="mono">03</span> Solução</h2>
                        <p>${p.solucao}</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="escuro" id="funcionalidades">
            <div class="container">
                <div class="surge">
                    ${rotulo('Funcionalidades entregues')}
                    <h2>O que o ${p.nome} <span class="destaque">faz hoje.</span></h2>
                </div>
                <div class="solucoes-grid">
                    ${p.funcionalidades.map((x) => html`<article class="solucao surge">${icone('i-check-fino')}<div><h3>${x.t}</h3><p>${x.d}</p></div></article>`)}
                </div>
                ${p.imagens.length > 0 && html`<div class="galeria surge">
                    ${p.imagens.map((i) => html`<figure><div class="celular"><img src="${i.src}" alt="${esc(i.alt)}" width="540" height="1164" loading="lazy" decoding="async"></div><figcaption>${i.alt}</figcaption></figure>`)}
                </div>`}
            </div>
        </section>

        <section class="claro" id="beneficios">
            <div class="container">
                <div class="surge">
                    ${rotulo(p.beneficiosTipo === 'medidos' ? 'Benefícios medidos' : 'Benefícios esperados')}
                    <h2>O que muda <span class="destaque">para quem usa.</span></h2>
                    ${p.beneficiosTipo !== 'medidos' && html`<p class="lead">Estes são os benefícios que as funcionalidades foram feitas para entregar. Ainda não são resultados medidos em clientes.</p>`}
                </div>
                <div class="beneficios-grid surge">
                    ${p.beneficios.map((x, i) => html`<div class="beneficio"><span class="num mono">0${i + 1}</span><h3>${x.t}</h3><p>${x.d}</p></div>`)}
                </div>

                <div class="resultados-caso surge">
                    <h2 class="h3">Resultados medidos</h2>
                    ${medidos
                        ? html`<div class="resultados">${p.resultados.map((r) => html`<div class="resultado"><span class="resultado-num">${esc(r.numero)}</span><p>${esc(r.descricao)}</p><span class="mono">${esc(r.fonte)}</span></div>`)}</div>`
                        : html`<p>Ainda não publicamos números de uso do ${p.nome}. Quando houver dados medidos e autorizados pelos clientes, eles entram aqui, com a fonte da medição.</p>`}
                </div>
            </div>
        </section>

        ${relacionados({ servicos: p.servicos, segmentos: [p.segmentoSlug] }, 'escuro')}

        ${ctaFinal({
            waMsg: p.wa,
            origem,
            titulo: html`Quer o ${p.nome} na sua empresa, ou <span class="destaque">algo feito do mesmo jeito para você?</span>`,
            lead: 'Conte como a sua empresa funciona. A reunião inicial é sem custo e você fala direto com quem desenvolveu este projeto.',
        })}
`;

    const schema = [
        {
            '@type': 'SoftwareApplication',
            '@id': urlAbs(caminho) + '#software',
            name: p.nome,
            description: texto(p.resumo),
            applicationCategory: 'BusinessApplication',
            operatingSystem: p.slug === 'navega-facil' ? 'iOS, Android, macOS' : 'Web, iOS, Android',
            url: p.link.href,
            ...(p.lojas ? { sameAs: [p.link.href, ...p.lojas.map((l) => l.href)] } : {}),
            image: p.imagens.map((i) => urlAbs(i.src)),
            author: orgRef,
            publisher: orgRef,
            audience: { '@type': 'BusinessAudience', name: p.segmento },
        },
    ];

    return {
        caminho,
        titulo: p.titulo,
        descricao: p.descricao,
        tipo: 'projeto',
        slug: p.slug,
        waMsg: p.wa,
        migalhas: crumbs,
        corpo,
        schema,
    };
};
