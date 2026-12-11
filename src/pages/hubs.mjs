// Páginas-índice (/servicos, /solucoes, /projetos), privacidade e 404.

import { site, waPadrao, condicoes } from '../data/site.mjs';
import { servicos, consultoria } from '../data/servicos.mjs';
import { segmentos, outrosSegmentos } from '../data/segmentos.mjs';
import { projetos, projetoPorSlug } from '../data/projetos.mjs';
import { html, esc, urlAbs, waAttrs, icone } from '../lib/util.mjs';
import { rotulo, migalhas, cardServico, cardProjeto, ctaFinal } from '../lib/components.mjs';

const lista = (caminho, itens) => ({
    '@type': 'ItemList',
    '@id': urlAbs(caminho) + '#lista',
    itemListElement: itens.map((i, n) => ({ '@type': 'ListItem', position: n + 1, name: i.nome, url: urlAbs(i.href) })),
});

const topo = (crumbs, rot, h1, lead) => html`<section class="hero hero-pagina hero-curto escuro">
    <div class="container">
        ${migalhas(crumbs)}
        ${rotulo(rot)}
        <h1>${h1}</h1>
        <p class="lead">${lead}</p>
    </div>
</section>`;

export const paginaServicos = () => {
    const crumbs = [{ nome: 'Início', href: '/' }, { nome: 'Serviços', href: '/servicos' }];
    const corpo = html`
        ${topo(crumbs, 'Serviços', html`Tecnologia sob medida para <span class="destaque">cada parte da operação.</span>`, 'Aplicativos, sistemas, SaaS, sites, integrações e automações. Escolha pelo problema que você quer resolver; se não souber qual é, a reunião inicial serve para isso.')}
        <section class="escuro">
            <div class="container">
                <h2 class="so-leitor">Todos os serviços</h2>
                <div class="servicos-grid" style="margin-top: 0">${servicos.map((s) => cardServico(s))}</div>
                <div class="consultoria surge">
                    <div class="servico-icone">${icone(consultoria.icone)}</div>
                    <div><h2 class="h3">${consultoria.nome}</h2><p>${consultoria.beneficio}</p></div>
                    <a class="btn btn-secundario" ${waAttrs('Olá! Conheci a NativaCode pelo site e gostaria de marcar a reunião inicial.', 'servicos-consultoria')}>${icone('i-whats')}Marcar a reunião inicial</a>
                </div>
            </div>
        </section>
        ${ctaFinal({ waMsg: waPadrao, origem: 'servicos' })}
`;
    return {
        caminho: '/servicos',
        titulo: 'Serviços: apps, sistemas, SaaS e automação | NativaCode',
        descricao: 'Desenvolvimento de aplicativos, sistemas web, SaaS, sites, integrações e automação de processos sob medida. Software house em Blumenau/SC, atende todo o Brasil.',
        tipo: 'hub',
        slug: 'servicos',
        migalhas: crumbs,
        corpo,
        schema: [lista('/servicos', servicos.map((s) => ({ nome: s.nome, href: '/' + s.slug })))],
    };
};

export const paginaSegmentos = () => {
    const crumbs = [{ nome: 'Início', href: '/' }, { nome: 'Segmentos', href: '/solucoes' }];
    const corpo = html`
        ${topo(crumbs, 'Segmentos', html`Soluções para o jeito que <span class="destaque">o seu ramo trabalha.</span>`, 'Cada ramo tem os seus gargalos. Em alguns, já temos produto próprio; em todos, partimos do processo da sua empresa.')}
        <section class="claro">
            <div class="container">
                <div class="segmentos-grid segmentos-grande surge">
                    ${segmentos.map((s) => {
                        const p = s.produto ? projetoPorSlug[s.produto] : null;
                        return html`<a class="segmento" href="/solucoes/${s.slug}" data-cta="segmento-${s.slug}">
                            <b>${s.nome}</b>
                            <span>${p && p.estagio === 'no-ar' ? `Com o ${p.nome}, produto da NativaCode` : p ? `${p.nome} em desenvolvimento` : 'Sistemas sob medida'}</span>
                            ${icone('i-seta')}
                        </a>`;
                    })}
                </div>
                <div class="outros surge">
                    <h2 class="h3">Seu ramo não está na lista?</h2>
                    <p>Também atendemos ${outrosSegmentos.join(', ').toLowerCase()} e outros ramos. O ponto de partida é sempre o mesmo: entender como a sua empresa funciona hoje.</p>
                    <a class="btn btn-primario" ${waAttrs('Olá! Conheci a NativaCode pelo site. Meu ramo não está na lista de segmentos e gostaria de conversar.', 'segmentos-outros')}>${icone('i-whats')}Conversar sobre o meu ramo</a>
                </div>
            </div>
        </section>
        ${ctaFinal({ waMsg: waPadrao, origem: 'segmentos' })}
`;
    return {
        caminho: '/solucoes',
        titulo: 'Soluções por segmento: oficinas, marinas, clínicas | NativaCode',
        descricao: 'Sistemas e aplicativos para oficinas mecânicas, marinas, confeitarias, clínicas, indústrias e prestadores de serviços. NativaCode, software house em Blumenau/SC.',
        tipo: 'hub',
        slug: 'solucoes',
        migalhas: crumbs,
        corpo,
        schema: [lista('/solucoes', segmentos.map((s) => ({ nome: s.nome, href: '/solucoes/' + s.slug })))],
    };
};

export const paginaProjetos = () => {
    const crumbs = [{ nome: 'Início', href: '/' }, { nome: 'Projetos', href: '/projetos' }];
    const proprios = projetos.filter((p) => p.tipo === 'produto' && p.estagio === 'no-ar');
    const clientes = projetos.filter((p) => p.tipo === 'cliente' && p.estagio === 'no-ar');
    const emDev = projetos.filter((p) => p.estagio === 'desenvolvimento');
    const grupo = (titulo, desc, itens) => itens.length > 0 && html`<div class="grupo-projetos">
        <div class="surge"><h2>${titulo}</h2><p class="lead">${desc}</p></div>
        <div class="projetos-grid">${itens.map(cardProjeto)}</div>
    </div>`;
    const corpo = html`
        ${topo(crumbs, 'Projetos', html`Soluções reais, <span class="destaque">não uma galeria de telas.</span>`, 'Cada projeto mostra o problema, o que foi construído e onde ele está hoje. Separamos o que é produto nosso, o que é projeto de cliente e o que ainda está em desenvolvimento.')}
        <section class="escuro">
            <div class="container">
                ${grupo('Produtos próprios', 'Desenvolvidos e mantidos pela NativaCode, no ar e disponíveis para empresas do segmento.', proprios)}
                ${grupo('Projetos para clientes', 'Sistemas construídos sob medida, publicados com autorização de cada cliente.', clientes)}
                ${grupo('Em desenvolvimento', 'Produtos que estamos construindo agora.', emDev)}
                ${clientes.length === 0 && html`<p class="case-nota surge">Os projetos que desenvolvemos para clientes entram aqui conforme cada empresa autoriza a publicação.</p>`}
            </div>
        </section>
        ${ctaFinal({ waMsg: 'Olá! Vi os projetos da NativaCode no site e gostaria de conversar sobre uma solução para minha empresa.', origem: 'projetos' })}
`;
    return {
        caminho: '/projetos',
        titulo: 'Projetos e estudos de caso | NativaCode',
        descricao: 'Estudos de caso da NativaCode: AprovaBox, sistema de orçamentos para oficinas, e Navega Fácil, app de gestão de marinas na App Store e no Google Play.',
        tipo: 'hub',
        slug: 'projetos',
        migalhas: crumbs,
        corpo,
        schema: [lista('/projetos', projetos.filter((p) => !p.semPagina).map((p) => ({ nome: p.nome, href: '/projetos/' + p.slug })))],
    };
};

export const paginaPrivacidade = ({ analytics }) => {
    const crumbs = [{ nome: 'Início', href: '/' }, { nome: 'Privacidade', href: '/privacidade' }];
    const corpo = html`
        ${topo(crumbs, 'Privacidade', 'Política de privacidade e cookies', `Como este site trata as suas informações, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018). Atualizada em ${site.atualizado.split('-').reverse().join('/')}.`)}
        <section class="claro">
            <div class="container texto-longo">
                <h2>O que este site coleta</h2>
                <p>Este site não tem cadastro, login nem banco de dados de visitantes. Os formulários e o diagnóstico funcionam no seu navegador: as respostas não são enviadas para servidores da NativaCode.</p>
                <p>Quando você clica em "Enviar pelo WhatsApp" ou "Enviar por e-mail", o site abre o seu WhatsApp ou o seu programa de e-mail com uma mensagem já escrita. Só é enviado o que você decidir enviar, e a conversa passa a seguir as regras do WhatsApp ou do seu provedor de e-mail.</p>

                <h2>Cookies e medição</h2>
                ${analytics
                    ? html`<p>Usamos ferramentas de medição (como Google Analytics, Google Tag Manager, Google Ads e Meta Pixel) para entender quantas pessoas visitam o site, de onde vêm e quais páginas levam a uma conversa. Elas só são carregadas se você clicar em "Aceitar" no aviso de cookies. Se você recusar, nenhuma delas é ativada.</p>
                        <p>Você pode mudar a sua escolha quando quiser: <button type="button" class="link-botao" data-consentimento-abrir>abrir as preferências de cookies</button>.</p>`
                    : html`<p>No momento, este site não usa cookies de medição ou de publicidade. Se isso mudar, um aviso pedirá o seu consentimento antes de qualquer ferramenta ser ativada.</p>`}
                <p>O site guarda no seu navegador apenas a sua escolha sobre cookies, para não perguntar de novo.</p>

                <h2>Dados de clientes</h2>
                <p>Nos projetos, os dados da empresa contratante são usados só para o projeto, com acesso restrito a quem trabalha nele, e ficam de preferência numa conta no nome da própria empresa. A NativaCode assina acordo de confidencialidade quando o cliente pede.</p>

                <h2>Seus direitos</h2>
                <p>Você pode pedir a confirmação, o acesso, a correção ou a exclusão de dados pessoais que a NativaCode tenha sobre você, por exemplo de uma conversa no WhatsApp ou por e-mail. Escreva para <a href="mailto:${site.email}">${site.email}</a>.</p>
            </div>
        </section>
`;
    return {
        caminho: '/privacidade',
        titulo: 'Política de privacidade | NativaCode',
        descricao: 'Como o site da NativaCode trata dados pessoais e cookies, conforme a LGPD.',
        tipo: 'institucional',
        slug: 'privacidade',
        migalhas: crumbs,
        corpo,
    };
};

export const pagina404 = () => ({
    caminho: '/404',
    titulo: 'Página não encontrada | NativaCode',
    descricao: 'O endereço pode ter mudado. Os serviços, projetos e o contato da NativaCode continuam no lugar.',
    robots: 'noindex',
    tipo: '404',
    corpo: html`<section class="hero hero-pagina hero-curto escuro">
        <div class="container">
            ${rotulo('Erro 404')}
            <h1>Essa página não existe.</h1>
            <p class="lead">O endereço pode ter mudado. O resto do site continua no lugar.</p>
            <div class="hero-ctas">
                <a class="btn btn-primario" href="/">Voltar para o início</a>
                <a class="btn btn-secundario" href="/servicos">Ver os serviços</a>
            </div>
        </div>
    </section>`,
});
