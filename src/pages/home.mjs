// Home: a página principal de conversão.

import { site, condicoes, waPadrao } from '../data/site.mjs';
import { servicos, consultoria } from '../data/servicos.mjs';
import { segmentos, outrosSegmentos } from '../data/segmentos.mjs';
import { projetos, projetoPorSlug } from '../data/projetos.mjs';
import { faqGrupos } from '../data/faq.mjs';
import { provaSocial } from '../data/prova-social.mjs';
import { html, esc, texto, urlAbs, waAttrs, icone, folha } from '../lib/util.mjs';
import { rotulo, confianca, cardServico, etiquetasProjeto, listaEtapas, faqLista, ctaFinal, secaoProvaSocial } from '../lib/components.mjs';
import { orgRef } from '../lib/layout.mjs';

const dores = [
    { t: 'Sua empresa depende de planilhas?', s: 'Sistema com os dados num lugar só, sem fórmula quebrada.', msg: 'A empresa depende de planilhas' },
    { t: 'Você perde horas com tarefas repetitivas?', s: 'Automação para o que se repete acontecer sozinho.', msg: 'Perdemos horas com tarefas repetitivas' },
    { t: 'Seus clientes perguntam o tempo todo sobre o pedido?', s: 'Status por link ou app, sem ninguém precisar responder.', msg: 'Os clientes perguntam o tempo todo sobre o pedido' },
    { t: 'Seus sistemas não conversam entre si?', s: 'Integração para digitar uma vez e aparecer em todos.', msg: 'Usamos vários sistemas que não conversam entre si' },
    { t: 'A operação depende exclusivamente de você?', s: 'Processo registrado no sistema, com cada um vendo a sua parte.', msg: 'A operação depende exclusivamente de mim' },
    { t: 'Informação importante se perde no WhatsApp?', s: 'Pedidos e orçamentos registrados, com histórico de cada cliente.', msg: 'Perdemos informações importantes pelo WhatsApp' },
    { t: 'A empresa cresce, mas os processos ficam desorganizados?', s: 'Diagnóstico do processo antes de qualquer sistema.', msg: 'A empresa está crescendo, mas os processos estão ficando desorganizados' },
    { t: 'Você paga mensalidade de um sistema que não atende?', s: 'Sistema sob medida, com código seu e sem mensalidade de licença.', msg: 'Pagamos mensalidade de sistemas que não atendem completamente' },
];

const produtoDestaque = (p, invertido) => html`<article class="case-grid produto${invertido ? ' produto-invertido' : ''}" id="${p.slug}" data-wa-secao="${esc(p.wa)}" data-projeto="${p.slug}">
    <div class="surge">
        ${etiquetasProjeto(p)}
        <span class="rotulo">${folha()}${p.nome} · ${p.segmento}</span>
        <h3>${p.h1.replace(/^[^:]+:\s*/, '').replace(/^./, (c) => c.toUpperCase())}</h3>
        <div class="case-bloco">
            <span class="mono">O problema</span>
            <p>${p.desafio[0]} ${p.desafio[1]}</p>
        </div>
        <div class="case-bloco">
            <span class="mono">O que a gente construiu</span>
            <ul class="case-lista">
                ${p.funcionalidades.slice(0, 4).map((f) => html`<li>${icone('i-check-fino')}<span><b>${f.t}.</b> ${f.d}</span></li>`)}
            </ul>
        </div>
        <div class="case-bloco" style="border-bottom: 0">
            <span class="mono">Onde está hoje</span>
            <div class="selos">${p.selos.map((s, i) => html`<span class="selo${i === p.selos.length - 1 ? ' apagado' : ''}">${s}</span>`)}</div>
            <p class="case-tech mono">${p.tecnologia.join(' · ')}</p>
        </div>
        <div class="case-ctas">
            <a class="btn btn-primario" href="/projetos/${p.slug}" data-cta="estudo-${p.slug}">Ver o estudo de caso${icone('i-seta')}</a>
            <a class="btn btn-secundario btn-loja" href="${p.link.href}" target="_blank" rel="noopener" data-cta="produto-${p.slug}">${p.link.rotulo}</a>
        </div>
    </div>
    <div class="case-visual surge" aria-hidden="true">
        ${p.imagens.slice(-2).map((i) => html`<div class="celular"><img src="${i.src}" alt="" width="540" height="1164" loading="lazy" decoding="async"></div>`)}
        <svg class="folha-fundo" style="color: var(--ciano)"><use href="#folha"/></svg>
    </div>
</article>`;

export const home = () => {
    const navega = projetoPorSlug['navega-facil'];
    const aprova = projetoPorSlug['aprovabox'];
    const emDev = projetos.filter((p) => p.estagio === 'desenvolvimento');
    const todasFaq = faqGrupos.flatMap((g) => g.itens);

    const corpo = html`
        <!-- 1. Hero -->
        <section class="hero escuro" id="inicio" data-wa-secao="${esc(waPadrao)}">
            <div class="container hero-grid">
                <div>
                    ${rotulo('Software sob medida · Blumenau/SC')}
                    <h1>Seu negócio cresceu. <span class="destaque">Seus processos acompanharam?</span></h1>
                    <p class="lead">Desenvolvemos aplicativos, sistemas e automações sob medida para reduzir tarefas manuais, organizar sua operação e acelerar o crescimento da sua empresa.</p>
                    <div class="hero-ctas">
                        <a class="btn btn-primario" ${waAttrs(waPadrao, 'hero')}>${icone('i-whats')}Quero transformar meu negócio</a>
                        <a class="btn btn-secundario" href="#produtos" data-cta="hero-projetos">Conheça nossos projetos</a>
                    </div>
                    ${confianca()}
                </div>
                <div class="hero-visual" aria-hidden="true">
                    <svg class="hero-folha" style="color: var(--ciano)"><use href="#folha"/></svg>
                    <div class="hero-celulares">
                        <div class="celular"><picture><source media="(max-width: 1020px)" srcset="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="><img src="${navega.imagens[0].src}" alt="" width="540" height="1164" fetchpriority="high"></picture></div>
                        <div class="celular"><picture><source media="(max-width: 1020px)" srcset="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="><img src="${aprova.imagens[1].src}" alt="" width="540" height="1164" fetchpriority="high"></picture></div>
                    </div>
                    <span class="hero-legenda mono">Navega Fácil e AprovaBox · feitos pela NativaCode</span>
                </div>
            </div>
        </section>

        <!-- 2. Dores -->
        <section class="claro" id="dores" data-wa-secao="Olá! Conheci a NativaCode pelo site. Me identifiquei com alguns problemas e gostaria de conversar.">
            <div class="container">
                <div class="dores-topo surge">
                    <div>
                        ${rotulo('Isso parece com a sua empresa?')}
                        <h2>Quanto custa continuar fazendo tudo <span class="destaque">do mesmo jeito?</span></h2>
                    </div>
                    <p class="lead">Marque o que acontece aí. Cada item tem conserto, e a gente mostra qual.</p>
                </div>

                <div class="dores-grid surge" role="group" aria-label="Problemas comuns nas empresas">
                    ${dores.map((d) => html`<label class="dor"><input type="checkbox" value="${esc(d.msg)}"><span class="caixa">${icone('i-check')}</span><span class="dor-texto"><span class="dor-pergunta">${d.t}</span><span class="dor-solucao">${d.s}</span></span></label>`)}
                </div>

                <div class="dores-resposta surge">
                    <p id="dores-texto" aria-live="polite">Se você marcou uma, <b>dá pra resolver.</b></p>
                    <a class="btn btn-ciano" id="dores-btn" ${waAttrs('Olá! Conheci a NativaCode pelo site. Me identifiquei com alguns problemas e gostaria de conversar.', 'dores')}>${icone('i-whats')}Mandar isso no WhatsApp</a>
                </div>

                <div class="calc surge" id="calculadora">
                    <div class="calc-entrada">
                        ${rotulo('Faz a conta')}
                        <h3>Quanto custa o seu processo manual?</h3>
                        <p>Pense numa tarefa repetida: copiar pedido, conferir planilha, responder a mesma pergunta.</p>
                        <div class="campo">
                            <div class="campo-topo"><label for="c-pessoas">Pessoas fazendo isso</label><output id="o-pessoas" for="c-pessoas">4</output></div>
                            <input type="range" id="c-pessoas" min="1" max="100" step="1" value="4">
                        </div>
                        <div class="campo">
                            <div class="campo-topo"><label for="c-horas">Horas por semana, cada uma</label><output id="o-horas" for="c-horas">5 h</output></div>
                            <input type="range" id="c-horas" min="1" max="40" step="1" value="5">
                        </div>
                        <div class="campo" style="margin-bottom: 0">
                            <div class="campo-topo"><label for="c-custo">Custo da hora (salário + encargos)</label><output id="o-custo" for="c-custo">R$ 25</output></div>
                            <input type="range" id="c-custo" min="10" max="150" step="5" value="25">
                        </div>
                    </div>
                    <div class="calc-saida" aria-live="polite">
                        <svg class="folha-fundo" style="color: var(--ciano)" aria-hidden="true"><use href="#folha"/></svg>
                        <span class="mono">Por ano, só em tempo</span>
                        <div class="calc-numero" id="r-ano">R$ 26.000</div>
                        <p class="calc-detalhe">São <b id="r-horas">87 horas</b> por mês, ou <b id="r-mes">R$ 2.167</b>. Sem contar o erro de digitação e o pedido que se perdeu no caminho.</p>
                        <a class="btn btn-ciano" id="calc-btn" ${waAttrs('Olá! Conheci a NativaCode pelo site e fiz a conta do meu processo manual. Gostaria de ver como reduzir isso.', 'calculadora')}>${icone('i-whats')}Quero reduzir isso</a>
                    </div>
                </div>

                <a class="faixa-diagnostico surge" href="/diagnostico" data-cta="home-diagnostico">
                    <span class="faixa-icone">${icone('i-grafico')}</span>
                    <span class="faixa-texto"><span class="mono">Ferramenta gratuita · 6 perguntas</span><b>Descubra o potencial de digitalização da sua empresa</b></span>
                    <span class="faixa-seta">${icone('i-seta')}</span>
                </a>
            </div>
        </section>

        <!-- 3. Serviços -->
        <section class="escuro" id="servicos" data-wa-secao="Olá! Conheci a NativaCode pelo site e gostaria de saber mais sobre os serviços.">
            <div class="container">
                <div class="surge">
                    ${rotulo('O que a gente faz')}
                    <h2>Não desenvolvemos apenas software. Desenvolvemos soluções para <span class="destaque">empresas que querem crescer.</span></h2>
                    <p class="lead">A gente parte do processo que você já tem e escolhe a ferramenta certa para ele. O resultado é medido no seu dia a dia, não na tecnologia usada.</p>
                </div>
                <div class="servicos-grid">
                    ${servicos.map((s) => cardServico(s))}
                </div>
                <div class="consultoria surge">
                    <div class="servico-icone">${icone(consultoria.icone)}</div>
                    <div>
                        <h3>${consultoria.nome}</h3>
                        <p>${consultoria.beneficio}</p>
                    </div>
                    <a class="btn btn-secundario" ${waAttrs('Olá! Conheci a NativaCode pelo site e gostaria de marcar a reunião inicial para entender o que vale a pena fazer na minha empresa.', 'consultoria')}>${icone('i-whats')}Marcar a reunião inicial</a>
                </div>
            </div>
        </section>

        <!-- 4. Projetos -->
        <section class="escuro case" id="produtos" data-wa-secao="Olá! Vi os projetos da NativaCode no site e gostaria de conversar sobre uma solução para minha empresa.">
            <div class="container">
                <div class="produtos-topo surge">
                    ${rotulo('Projetos')}
                    <h2>Soluções reais, <span class="destaque">no ar e em uso.</span></h2>
                    <p class="lead">Antes de construir para a sua empresa, a gente construiu para nós. Cada produto nasceu de um problema de quem trabalha no balcão, na oficina e no pátio.</p>
                </div>
                ${produtoDestaque(aprova, false)}
                ${produtoDestaque(navega, true)}
                ${emDev.length > 0 && html`<div class="em-dev surge">
                    ${emDev.map((p) => html`<div class="em-dev-item" data-projeto="${p.slug}">
                        ${etiquetasProjeto(p)}
                        <h3>${p.nome} <span class="mono">${p.segmento}</span></h3>
                        <p>${p.resumo}</p>
                        <a class="link-seta" href="/solucoes/${p.segmentoSlug}">Sistemas para ${p.segmento.toLowerCase()}${icone('i-seta')}</a>
                    </div>`)}
                </div>`}
                <div class="produtos-rodape surge">
                    <p>Esses são os nossos produtos. Para a sua empresa, a gente constrói o sistema que ela precisa, do mesmo jeito.</p>
                    <a class="btn btn-secundario" href="/projetos" data-cta="home-todos-projetos">Ver todos os projetos${icone('i-seta')}</a>
                </div>
            </div>
        </section>

        <!-- 5. Segmentos -->
        <section class="claro" id="segmentos" data-wa-secao="${esc(waPadrao)}">
            <div class="container">
                <div class="surge">
                    ${rotulo('Para quem')}
                    <h2>Empresas que já funcionam e <span class="destaque">precisam de estrutura para crescer.</span></h2>
                    <p class="lead">Atendemos empresas de vários ramos. Em alguns, já temos produto próprio; em todos, partimos do seu processo.</p>
                </div>
                <div class="segmentos-grid surge">
                    ${segmentos.map((s) => html`<a class="segmento" href="/solucoes/${s.slug}" data-cta="segmento-${s.slug}">
                        <b>${s.nome}</b>
                        <span>${s.produto && projetoPorSlug[s.produto]?.estagio === 'no-ar' ? `Com o ${projetoPorSlug[s.produto].nome}` : 'Sistemas sob medida'}</span>
                        ${icone('i-seta')}
                    </a>`)}
                </div>
                <p class="outros-segmentos surge">Também atendemos ${outrosSegmentos.join(', ').toLowerCase()} e outros ramos. <a href="/solucoes">Ver todos os segmentos</a></p>
            </div>
        </section>

        <!-- 6. Como funciona -->
        <section class="escuro" id="como-funciona" data-wa-secao="Olá! Conheci a NativaCode pelo site e gostaria de marcar uma reunião inicial.">
            <div class="container">
                <div class="surge">
                    ${rotulo('Como funciona')}
                    <h2>Do primeiro contato à evolução do sistema, <span class="destaque">sem surpresa no meio.</span></h2>
                    <p class="lead">Nunca contratou um desenvolvimento sob medida? Este é o caminho, com o prazo de cada etapa.</p>
                </div>
                ${listaEtapas()}
            </div>
        </section>

        <!-- 7. Como é cobrado + garantia -->
        <section class="claro" id="preco" data-wa-secao="Olá! Conheci a NativaCode pelo site e gostaria de um orçamento.">
            <div class="container">
                <div class="surge">
                    ${rotulo('Como é cobrado')}
                    <h2>Você sabe quanto vai pagar <span class="destaque">antes de começar.</span></h2>
                    <p class="lead">Cada projeto é de um tamanho, por isso não tem tabela de preço. A forma de cobrar é sempre a mesma.</p>
                </div>
                <div class="cobranca-grid">
                    <div class="regras">
                        <div class="regra surge"><span class="num">01</span><div><h3>Orçamento em até 48h</h3><p>Depois da conversa, a proposta chega por escrito em até dois dias úteis.</p></div></div>
                        <div class="regra surge"><span class="num">02</span><div><h3>Preço fechado</h3><p>O valor combinado é o valor pago. Se aparecer algo novo no meio do caminho, a gente combina com você antes de fazer.</p></div></div>
                        <div class="regra surge"><span class="num">03</span><div><h3>Pagamento por etapa entregue</h3><p>Você paga em partes, conforme cada etapa fica pronta.</p></div></div>
                        <p class="referencia surge">Vai de uma automação pontual, a partir de ${condicoes.precoMinimo}, a sistemas que rodam a operação inteira. <span>Projetos maiores a gente orça depois da conversa.</span></p>
                    </div>
                    <aside class="garantia surge" aria-label="Garantia">
                        <svg class="folha-fundo" style="color: var(--ciano)" aria-hidden="true"><use href="#folha"/></svg>
                        ${icone('i-escudo', 'class="garantia-icone"')}
                        <div class="garantia-num">${condicoes.garantiaDias}<small>dias de garantia</small></div>
                        <h3>Deu problema no que a gente fez? A gente corrige.</h3>
                        <p>Nos ${condicoes.garantiaDias} dias depois da entrega, qualquer erro no que foi construído é corrigido sem custo.</p>
                        <ul>
                            <li>${icone('i-check-fino')}O código é seu</li>
                            <li>${icone('i-check-fino')}Os dados são seus</li>
                            <li>${icone('i-check-fino')}Contrato e nota fiscal em todo projeto</li>
                            <li>${icone('i-check-fino')}Acordo de confidencialidade, se você preferir</li>
                        </ul>
                        <p class="letra-miuda">Funcionalidade nova ou mudança de escopo não entra na garantia. Isso a gente orça à parte, combinado antes.</p>
                    </aside>
                </div>
            </div>
        </section>

        ${secaoProvaSocial('escuro')}

        <!-- 8. Quem faz -->
        <section class="escuro" id="sobre" data-wa-secao="Olá, Gustavo! Conheci a NativaCode pelo site e gostaria de conversar.">
            <div class="container sobre-grid">
                <div class="foto surge">
                    <picture>
                        <source srcset="${site.fundador.fotoWebp}" type="image/webp">
                        <img src="${site.fundador.foto}" alt="Gustavo Stelle Cunha, fundador da NativaCode" width="720" height="900" loading="lazy" decoding="async">
                    </picture>
                    <div class="foto-etiqueta">
                        <b>${site.fundador.nome}</b>
                        <span class="mono">Fundador · Blumenau/SC</span>
                    </div>
                </div>
                <div class="sobre-texto surge">
                    ${rotulo('Quem faz')}
                    <h2>Quem entende o seu problema é <span class="destaque">quem escreve o código.</span></h2>
                    <p>A NativaCode foi fundada por ${site.fundador.nome}, que desenvolve software há ${site.fundador.anosExperiencia}. É ele quem conduz a reunião inicial, desenha a solução e participa do desenvolvimento de cada projeto.</p>
                    <p>Por isso a conversa não passa por vendedor nem por intermediário: quem ouve o seu problema é quem vai construir a solução, e é com essa mesma pessoa que você fala quando precisar de ajuste.</p>
                    <!-- TROCAR pela frase do Gustavo (CONTEUDO.md, seção 3: "Por que você faz isso") -->
                    <p class="frase">Gosto de ver o sistema rodando na operação do cliente. Considero o trabalho pronto quando ele resolve o problema de alguém.</p>
                    <p>Em projeto maior, o time cresce com gente de confiança. Você continua falando com a mesma pessoa.</p>
                    <div class="fatos">
                        <div class="fato"><span class="mono">Experiência</span><span>${site.fundador.anosExperiencia.replace(/^./, (c) => c.toUpperCase())} desenvolvendo software</span></div>
                        <div class="fato"><span class="mono">Produtos próprios</span><span>AprovaBox e Navega Fácil no ar</span></div>
                        <div class="fato"><span class="mono">Presencial</span><span>Blumenau e Vale do Itajaí</span></div>
                        <div class="fato"><span class="mono">Online</span><span>Brasil todo</span></div>
                    </div>
                    <p class="case-tech mono">Kotlin Multiplatform · Next.js · TypeScript · Postgres · iOS · Android · Web</p>
                </div>
            </div>
        </section>

        <!-- 9. FAQ -->
        <section class="claro" id="faq" data-wa-secao="Olá! Conheci a NativaCode pelo site e fiquei com uma dúvida.">
            <div class="container faq-grid">
                <div class="faq-lado surge">
                    ${rotulo('Perguntas frequentes')}
                    <h2>O que todo empresário pergunta antes de começar.</h2>
                    <p class="lead">Não achou a sua? Manda no WhatsApp.</p>
                    <a class="btn btn-primario" ${waAttrs('Olá! Conheci a NativaCode pelo site e fiquei com uma dúvida.', 'faq')}>${icone('i-whats')}Perguntar no WhatsApp</a>
                </div>
                <div class="faq-grupos surge">
                    ${faqGrupos.map((g) => html`<div class="faq-grupo"><h3 class="faq-grupo-titulo mono">${g.titulo}</h3>${faqLista(g.itens)}</div>`)}
                </div>
            </div>
        </section>

        ${ctaFinal({ waMsg: 'Olá! Conheci a NativaCode pelo site e quero resolver: ', origem: 'home' })}
`;

    const schema = [
        {
            '@type': 'ProfessionalService',
            '@id': urlAbs('/') + '#empresa',
            name: site.nome,
            alternateName: 'Nativa Code',
            slogan: site.slogan,
            description: 'Software house de Blumenau (SC) que desenvolve aplicativos iOS e Android, sistemas web, SaaS, sites, integrações e automações sob medida para empresas que querem crescer.',
            url: site.url,
            logo: urlAbs('/assets/brand/apple-touch-icon.png'),
            image: urlAbs(site.ogImage),
            telephone: site.telefoneSchema,
            email: site.email,
            priceRange: 'A partir de R$ 3.000',
            founder: { '@id': urlAbs('/') + '#gustavo' },
            address: { '@type': 'PostalAddress', addressLocality: 'Blumenau', addressRegion: 'SC', addressCountry: 'BR' },
            areaServed: [
                { '@type': 'City', name: 'Blumenau' },
                { '@type': 'AdministrativeArea', name: 'Vale do Itajaí' },
                { '@type': 'State', name: 'Santa Catarina' },
                { '@type': 'Country', name: 'Brasil' },
            ],
            knowsAbout: ['Desenvolvimento de software sob medida', 'Desenvolvimento de aplicativos iOS e Android', 'Desenvolvimento de sistemas web', 'Desenvolvimento de SaaS', 'Automação de processos', 'Integração de sistemas', 'Kotlin Multiplatform'],
            ...(site.instagram ? { sameAs: [site.instagram] } : {}),
            ...(provaSocial.avaliacao ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: provaSocial.avaliacao.nota, reviewCount: provaSocial.avaliacao.total } } : {}),
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Serviços',
                itemListElement: servicos.map((s) => ({
                    '@type': 'Offer',
                    itemOffered: { '@type': 'Service', name: s.nome, description: texto(s.beneficio), url: urlAbs('/' + s.slug) },
                })),
            },
            makesOffer: { '@type': 'Offer', description: 'Reunião inicial sem custo e sem compromisso; proposta com preço fechado em até 48h.' },
        },
        {
            '@type': 'Person',
            '@id': urlAbs('/') + '#gustavo',
            name: site.fundador.nome,
            jobTitle: site.fundador.cargo,
            worksFor: orgRef,
            image: urlAbs(site.fundador.foto),
            homeLocation: { '@type': 'City', name: 'Blumenau' },
            knowsAbout: ['Desenvolvimento de software', 'Kotlin Multiplatform', 'Desenvolvimento web', 'Aplicativos iOS e Android'],
        },
        {
            '@type': 'WebSite',
            '@id': urlAbs('/') + '#site',
            url: site.url,
            name: site.nome,
            inLanguage: 'pt-BR',
            publisher: orgRef,
        },
        {
            '@type': 'FAQPage',
            '@id': urlAbs('/') + '#faq',
            mainEntity: todasFaq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: texto(f.a) } })),
        },
    ];

    return {
        caminho: '/',
        titulo: 'Software house em Blumenau: sistemas, apps e automações | NativaCode',
        ogTitulo: 'NativaCode · Tecnologia que resolve',
        descricao: 'Software house em Blumenau/SC. Aplicativos, sistemas web, SaaS e automações sob medida para empresas que querem crescer. Reunião inicial sem custo e proposta em 48h.',
        tipo: 'home',
        waMsg: waPadrao,
        preloads: [navega.imagens[0].src, aprova.imagens[1].src],
        corpo,
        schema,
    };
};
