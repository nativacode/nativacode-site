// Componentes de página reutilizados por todos os templates.

import { site, menu, condicoes, waPadrao } from '../data/site.mjs';
import { servicos, servicoPorSlug } from '../data/servicos.mjs';
import { segmentos, segmentoPorSlug } from '../data/segmentos.mjs';
import { projetoPorSlug, rotuloTipo, rotuloEstagio } from '../data/projetos.mjs';
import { provaSocial, temProvaSocial } from '../data/prova-social.mjs';
import { html, esc, waAttrs, icone, folha } from './util.mjs';

/** Sprite com a folha do N e os ícones de linha (estilo Lucide, desenhados à mão). */
export const sprite = () => html`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
    <defs>
        <symbol id="folha" viewBox="40 4 20 21"><path d="M42 23 C42 14 47 8 57 6 C58 15 53 21 42 23 Z" fill="currentColor"/></symbol>
        <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
        <symbol id="i-check-fino" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
        <symbol id="i-whats" viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 10.5c.5 1.6 2 3.1 3.6 3.6l1.1-1.1 2 .9c-.2 1.1-1.1 1.9-2.2 1.9A6 6 0 0 1 8.2 10c0-1.1.8-2 1.9-2.2l.9 2Z" fill="currentColor"/></symbol>
        <symbol id="i-seta" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
        <symbol id="i-agenda" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
        <symbol id="i-mais" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>
        <symbol id="i-celular" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></g></symbol>
        <symbol id="i-monitor" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></g></symbol>
        <symbol id="i-raio" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
        <symbol id="i-camadas" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/></g></symbol>
        <symbol id="i-globo" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></g></symbol>
        <symbol id="i-conexao" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect x="13" y="13" width="8" height="8" rx="2"/></g></symbol>
        <symbol id="i-bussola" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3 6.3-2.1Z"/></g></symbol>
        <symbol id="i-escudo" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></g></symbol>
        <symbol id="i-estrela" viewBox="0 0 24 24"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z" fill="currentColor"/></symbol>
        <symbol id="i-grafico" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/></g></symbol>
    </defs>
</svg>`;

export const header = (waMsg) => html`<header id="topo">
    <nav class="container" aria-label="Principal">
        <a href="/" class="logo" aria-label="NativaCode, página inicial"><img src="/assets/brand/logo.svg" alt="NativaCode" width="116" height="30"></a>
        <ul class="nav-links" id="menu">
            ${menu.map((m) => html`<li><a href="${m.href}">${m.rotulo}</a></li>`)}
            <li><a class="btn btn-primario nav-cta" ${waAttrs(waMsg, 'menu')}>Chamar no WhatsApp</a></li>
        </ul>
        <button class="menu-btn" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="l1" d="M4 7h16"/><path class="l2" d="M4 12h16"/><path class="l3" d="M4 17h16"/></svg>
        </button>
    </nav>
</header>`;

export const footer = ({ analytics }) => html`<footer>
    <div class="container">
        <div class="footer-grid">
            <div class="footer-marca">
                <a href="/" class="footer-logo"><img src="/assets/brand/logo-slogan.svg" alt="NativaCode, tecnologia que resolve" width="178" height="46" loading="lazy"></a>
                <p>Software house de Blumenau (SC). Desenvolvemos sistemas web, aplicativos, SaaS, integrações e automações sob medida para empresas que querem crescer, no Vale do Itajaí e no Brasil todo.</p>
                <p class="footer-contato">
                    <a ${waAttrs(waPadrao, 'rodape')}>WhatsApp ${site.telefoneExibicao}</a><br>
                    <a href="mailto:${site.email}" data-origem="rodape">${site.email}</a>
                </p>
            </div>
            <div>
                <h2 class="footer-titulo">Serviços</h2>
                <ul>${servicos.map((s) => html`<li><a href="/${s.slug}">${s.nome}</a></li>`)}</ul>
            </div>
            <div>
                <h2 class="footer-titulo">Segmentos</h2>
                <ul>${segmentos.map((s) => html`<li><a href="/solucoes/${s.slug}">${s.curto}</a></li>`)}</ul>
            </div>
            <div>
                <h2 class="footer-titulo">NativaCode</h2>
                <ul>
                    <li><a href="/projetos">Projetos</a></li>
                    <li><a href="/diagnostico">Diagnóstico gratuito</a></li>
                    <li><a href="/#sobre">Quem faz</a></li>
                    <li><a href="/privacidade">Privacidade</a></li>
                    ${analytics && html`<li><button type="button" class="link-botao" data-consentimento-abrir>Preferências de cookies</button></li>`}
                    ${site.instagram && html`<li><a href="${esc(site.instagram)}" target="_blank" rel="noopener">Instagram</a></li>`}
                </ul>
            </div>
        </div>
        <div class="footer-base">
            <span>&copy; ${new Date().getFullYear()} NativaCode${site.cnpj ? ` · CNPJ ${esc(site.cnpj)}` : ''}. Tecnologia que resolve.</span>
            <span class="mono">Feito em Blumenau/SC</span>
        </div>
    </div>
</footer>`;

export const waFlutuante = (waMsg) =>
    html`<a class="wa-flutuante" id="wa-flutuante" ${waAttrs(waMsg, 'flutuante')} aria-label="Conversar no WhatsApp">${icone('i-whats')}<span>WhatsApp</span></a>`;

export const bannerConsentimento = () => html`<div class="consentimento" id="consentimento" role="region" aria-label="Preferências de cookies" hidden>
    <p>Usamos cookies de medição para entender como o site é usado e melhorar o atendimento. Eles só são ativados se você aceitar. <a href="/privacidade">Saiba mais</a>.</p>
    <div class="consentimento-botoes">
        <button type="button" class="btn btn-secundario btn-pequeno" data-consentimento="negar">Recusar</button>
        <button type="button" class="btn btn-primario btn-pequeno" data-consentimento="aceitar">Aceitar</button>
    </div>
</div>`;

export const rotulo = (texto) => html`<span class="rotulo">${folha()}${texto}</span>`;

export const migalhas = (itens) => html`<nav class="migalhas mono" aria-label="Você está em">
    <ol>${itens.map((i, n) => (n < itens.length - 1 ? html`<li><a href="${i.href}">${i.nome}</a></li>` : html`<li aria-current="page">${i.nome}</li>`))}</ol>
</nav>`;

/** Lista curta de diferenciais verdadeiros, para ficar perto dos CTAs. */
export const confianca = (extra = '') => html`<ul class="confianca${extra ? ' ' + extra : ''}" aria-label="Como trabalhamos">
    <li>${icone('i-check-fino')}${condicoes.reuniao.replace(' e sem compromisso', '')}</li>
    <li>${icone('i-check-fino')}${condicoes.proposta}</li>
    <li>${icone('i-check-fino')}${condicoes.garantiaDias} dias de garantia</li>
    <li>${icone('i-check-fino')}Código e dados são seus</li>
</ul>`;

/** Card de serviço (home e páginas relacionadas). */
export const cardServico = (s, { link = true } = {}) => html`<article class="servico surge">
    <div class="servico-icone">${icone(s.icone)}</div>
    <h3>${link ? html`<a href="/${s.slug}" class="link-card">${s.nome}</a>` : s.nome}</h3>
    <p>${s.beneficio}</p>
    ${s.exemplo && html`<p class="exemplo">${folha('class="folha-marcador"')}${s.exemplo}</p>`}
    ${link && html`<span class="servico-mais mono" aria-hidden="true">Saiba mais ${icone('i-seta')}</span>`}
</article>`;

export const etiquetasProjeto = (p) => html`<div class="etiquetas">
    <span class="etiqueta">${rotuloTipo[p.tipo]}</span>
    <span class="etiqueta ${p.estagio === 'no-ar' ? 'etiqueta-ativa' : 'etiqueta-dev'}">${rotuloEstagio[p.estagio]}</span>
</div>`;

/** Card de projeto, usado em /projetos e nas páginas de serviço/segmento. */
export const cardProjeto = (p) => {
    const temPagina = !p.semPagina;
    const img = p.imagens?.[0];
    return html`<article class="card-projeto surge${img ? '' : ' sem-imagem'}" data-projeto="${p.slug}">
        ${img && html`<div class="card-projeto-img"><img src="${img.src}" alt="${esc(img.alt)}" width="540" height="1164" loading="lazy" decoding="async"></div>`}
        <div class="card-projeto-texto">
            ${etiquetasProjeto(p)}
            <h3>${temPagina ? html`<a href="/projetos/${p.slug}" class="link-card">${p.nome}</a>` : p.nome}</h3>
            <p class="mono card-projeto-seg">${p.segmento}</p>
            <p>${p.resumo}</p>
            ${temPagina
                ? html`<span class="servico-mais mono" aria-hidden="true">Ver estudo de caso ${icone('i-seta')}</span>`
                : html`<a class="btn btn-secundario btn-pequeno" ${waAttrs(p.wa, 'projeto-' + p.slug)}>${icone('i-whats')}${p.ctaWa}</a>`}
        </div>
    </article>`;
};

export const listaProjetos = (slugs) => slugs.map((s) => projetoPorSlug[s]).filter(Boolean);

/** FAQ com <details>. Cada página passa as próprias perguntas. */
export const faqLista = (itens) => html`<div class="faq-lista">
    ${itens.map((i) => html`<details>
        <summary><span>${i.q}</span><span class="mais" aria-hidden="true">${icone('i-mais')}</span></summary>
        <p>${i.a}</p>
    </details>`)}
</div>`;

/** Etapas do processo (6). `compacto` mostra só o título e o prazo. */
export const etapas = [
    { n: '01', nome: 'Diagnóstico', t: 'Entendemos sua empresa', d: 'Reunião inicial sem custo e sem compromisso. Você conta o problema e já sai com o caminho para resolver, seja com sistema ou só arrumando o processo.', prazo: 'Presencial, chamada ou WhatsApp' },
    { n: '02', nome: 'Planejamento', t: 'Definimos a melhor solução', d: 'Desenhamos o que entra na primeira versão, o que fica para depois e como o sistema conversa com o que você já usa.', prazo: 'Junto com você' },
    { n: '03', nome: 'Proposta', t: 'Escopo, investimento e prazo', d: 'Por escrito: o que entra, o que fica de fora, as etapas, o prazo e o valor fechado.', prazo: 'Em até 48h' },
    { n: '04', nome: 'Desenvolvimento', t: 'Construímos com você por perto', d: 'Você usa a primeira versão no dia a dia e pede os ajustes antes de seguirmos para a próxima etapa.', prazo: 'Primeira versão em 2 a 3 semanas' },
    { n: '05', nome: 'Entrega', t: 'Implantação e treinamento', d: 'Sua equipe aprende a usar, o sistema entra no ar e a garantia começa a contar.', prazo: '90 dias de garantia' },
    { n: '06', nome: 'Evolução', t: 'Acompanhamos o crescimento', d: 'Depois da garantia, o sistema evolui com a empresa: suporte mensal ou por chamado, e novas etapas orçadas antes.', prazo: 'Suporte mensal ou por chamado' },
];

export const listaEtapas = ({ compacto = false } = {}) => html`<ol class="etapas${compacto ? ' etapas-compacto' : ''}">
    ${etapas.map((e) => html`<li class="etapa surge">
        <span class="mono">${e.n} · ${e.nome}</span>
        <h3>${e.t}</h3>
        ${!compacto && html`<p>${e.d}</p>`}
        <span class="prazo">${e.prazo}</span>
    </li>`)}
</ol>`;

/** Formulário de contato: monta a mensagem e abre o WhatsApp. Nada é enviado para servidor nosso. */
export const formContato = (origem, { segmento = '' } = {}) => html`<form class="form-contato surge" data-form-contato data-origem="${esc(origem)}" novalidate>
    <h3>Prefere mandar por escrito?</h3>
    <p class="form-nota">Preencha e a mensagem abre pronta no seu WhatsApp. Nada fica guardado neste site.</p>
    <div class="form-grade">
        <label class="campo-texto"><span>Seu nome</span><input type="text" name="nome" autocomplete="name" required></label>
        <label class="campo-texto"><span>Empresa</span><input type="text" name="empresa" autocomplete="organization"></label>
        <label class="campo-texto"><span>Segmento</span><input type="text" name="segmento" value="${esc(segmento)}" placeholder="Ex.: oficina, clínica, indústria"></label>
        <label class="campo-texto"><span>Cidade</span><input type="text" name="cidade" autocomplete="address-level2"></label>
        <label class="campo-texto campo-largo"><span>O que você precisa resolver?</span><textarea name="mensagem" rows="3" required placeholder="Ex.: os pedidos chegam pelo WhatsApp e se perdem"></textarea></label>
    </div>
    <p class="form-erro" role="alert" hidden>Preencha seu nome e o que você precisa resolver.</p>
    <div class="form-botoes">
        <button type="submit" class="btn btn-ciano" value="whatsapp">${icone('i-whats')}Enviar pelo WhatsApp</button>
        <button type="submit" class="btn btn-secundario" value="email">${icone('i-agenda')}Enviar por e-mail</button>
    </div>
</form>`;

/** Seção final de CTA, igual em todas as páginas, com a mensagem da página. */
export const ctaFinal = ({ waMsg, origem, titulo, lead, form = true, segmento = '' }) => html`<section class="escuro final" id="contato" data-wa-secao="${esc(waMsg)}">
    <svg class="folha-fundo" style="color: var(--ciano)" aria-hidden="true"><use href="#folha"/></svg>
    <div class="container">
        <div class="final-topo surge">
            ${rotulo('Vamos conversar')}
            <h2>${titulo || html`Conta o problema pra gente. Na primeira reunião você já sai com <span class="destaque">o caminho pra resolver.</span>`}</h2>
            <p class="lead">${lead || 'A reunião inicial não tem custo nem compromisso, e não é apresentação de vendas. Você fala direto com quem vai desenvolver.'}</p>
            <div class="final-ctas">
                <a class="btn btn-primario" ${waAttrs(waMsg, origem + '-final')}>${icone('i-whats')}Conversar no WhatsApp</a>
                <a class="btn btn-secundario" href="mailto:${site.email}?subject=${encodeURIComponent('Agendar reunião com a NativaCode')}&amp;body=${encodeURIComponent('Olá! Gostaria de agendar uma reunião.\n\nEmpresa:\nCargo:\nO que precisamos resolver:\nMelhores dias e horários:\n')}" data-origem="${esc(origem)}-email" data-cta="agendar-reuniao">${icone('i-agenda')}Agendar reunião por e-mail</a>
            </div>
            <p class="mono final-contatos">${site.telefoneExibicao} · ${site.email} · Blumenau/SC</p>
        </div>
        ${form && formContato(origem, { segmento })}
    </div>
</section>`;

/** Links internos para outros serviços e segmentos. */
export const relacionados = ({ servicos: sv = [], segmentos: sg = [] }, tema = 'claro') => html`<section class="${tema} relacionados">
    <div class="container">
        <h2 class="relacionados-titulo surge">Veja também</h2>
        <div class="relacionados-grid surge">
            ${sv.map((s) => servicoPorSlug[s]).filter(Boolean).map((s) => html`<a class="relacionado" href="/${s.slug}"><span class="mono">Serviço</span><b>${s.nome}</b>${icone('i-seta')}</a>`)}
            ${sg.map((s) => segmentoPorSlug[s]).filter(Boolean).map((s) => html`<a class="relacionado" href="/solucoes/${s.slug}"><span class="mono">Segmento</span><b>${s.curto}</b>${icone('i-seta')}</a>`)}
            <a class="relacionado" href="/diagnostico"><span class="mono">Ferramenta gratuita</span><b>Diagnóstico de digitalização</b>${icone('i-seta')}</a>
        </div>
    </div>
</section>`;

/**
 * Prova social. Cada bloco só renderiza com itens autorizados; sem nenhum, a seção não existe.
 * Edite src/data/prova-social.mjs para preencher.
 */
export const secaoProvaSocial = (tema = 'claro') => {
    if (!temProvaSocial) return '';
    const p = provaSocial;
    return html`<section class="${tema} prova-social" id="clientes">
    <div class="container">
        <div class="surge">
            ${rotulo('Quem já trabalhou com a gente')}
            <h2>O que dizem e o que mudou.</h2>
        </div>
        ${p.avaliacao && html`<a class="avaliacao surge" href="${esc(p.avaliacao.url)}" target="_blank" rel="noopener">
            <span class="avaliacao-nota">${String(p.avaliacao.nota).replace('.', ',')}</span>
            <span class="estrelas" aria-hidden="true">${[1, 2, 3, 4, 5].map(() => icone('i-estrela'))}</span>
            <span>${p.avaliacao.total} avaliações no ${esc(p.avaliacao.fonte)}</span>
        </a>`}
        ${p.resultados.length > 0 && html`<div class="resultados surge">
            ${p.resultados.map((r) => html`<div class="resultado"><span class="resultado-num">${esc(r.numero)}</span><p>${esc(r.descricao)}</p><span class="mono">${esc(r.fonte)}</span></div>`)}
        </div>`}
        ${p.depoimentos.length > 0 && html`<div class="depoimentos surge">
            ${p.depoimentos.map((d) => html`<figure class="depoimento">
                <blockquote><p>${esc(d.texto)}</p></blockquote>
                <figcaption>${d.foto && html`<img src="${esc(d.foto)}" alt="" width="48" height="48" loading="lazy">`}<span><b>${esc(d.nome)}</b>${esc([d.cargo, d.empresa].filter(Boolean).join(', '))}${d.cidade ? ' · ' + esc(d.cidade) : ''}</span></figcaption>
            </figure>`)}
        </div>`}
        ${p.videos.length > 0 && html`<div class="videos surge">
            ${p.videos.map((v) => html`<figure class="video">
                <div class="video-quadro"><iframe src="https://www.youtube-nocookie.com/embed/${esc(v.youtubeId)}" title="${esc(v.titulo)}" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
                <figcaption><b>${esc(v.titulo)}</b>${v.descricao ? ' ' + esc(v.descricao) : ''}</figcaption>
            </figure>`)}
        </div>`}
        ${p.logos.length > 0 && html`<ul class="logos surge" aria-label="Empresas atendidas">
            ${p.logos.map((l) => html`<li><img src="${esc(l.arquivo)}" alt="${esc(l.nome)}" loading="lazy" height="40"></li>`)}
        </ul>`}
        ${p.entregues.length > 0 && html`<ul class="entregues surge">
            ${p.entregues.map((e) => html`<li><b>${esc(e.nome)}</b><span>${esc([e.cliente, e.cidade, e.ano].filter(Boolean).join(' · '))}</span></li>`)}
        </ul>`}
    </div>
</section>`;
};
