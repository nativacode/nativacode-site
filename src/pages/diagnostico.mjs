// Diagnóstico gratuito de digitalização (/diagnostico).
// As opções e os pesos ficam aqui; o cálculo roda em src/js/diagnostico.js, no navegador.
// Nada é enviado para servidor: o visitante decide se compartilha o resultado pelo WhatsApp.

import { segmentos } from '../data/segmentos.mjs';
import { servicos } from '../data/servicos.mjs';
import { html, esc, urlAbs, icone, waAttrs } from '../lib/util.mjs';
import { rotulo, migalhas } from '../lib/components.mjs';

export const perguntas = [
    {
        id: 'segmento',
        titulo: 'Qual é o segmento da sua empresa?',
        tipo: 'radio',
        opcoes: [
            ...segmentos.map((s) => ({ v: s.slug, t: s.nome })),
            { v: 'distribuidora', t: 'Distribuidora ou atacado' },
            { v: 'varejo', t: 'Varejo ou comércio' },
            { v: 'imobiliaria', t: 'Imobiliária' },
            { v: 'escritorio', t: 'Escritório (contabilidade, advocacia, engenharia)' },
            { v: 'logistica', t: 'Logística ou transporte' },
            { v: 'startup', t: 'Startup ou ideia de produto' },
            { v: 'outro', t: 'Outro' },
        ],
    },
    {
        id: 'equipe',
        titulo: 'Quantas pessoas trabalham na empresa?',
        tipo: 'radio',
        opcoes: [
            { v: '1-5', t: '1 a 5' },
            { v: '6-20', t: '6 a 20' },
            { v: '21-50', t: '21 a 50' },
            { v: '51-200', t: '51 a 200' },
            { v: '200+', t: 'Mais de 200' },
        ],
    },
    {
        id: 'controle',
        titulo: 'Como vocês controlam os processos hoje?',
        ajuda: 'Marque tudo o que usam.',
        tipo: 'checkbox',
        opcoes: [
            { v: 'papel', t: 'Papel, caderno ou quadro', p: 0 },
            { v: 'whatsapp', t: 'Conversas no WhatsApp', p: 1 },
            { v: 'planilhas', t: 'Planilhas', p: 2 },
            { v: 'pronto-parcial', t: 'Sistema pronto que não atende tudo', p: 3 },
            { v: 'varios', t: 'Vários sistemas que não conversam entre si', p: 3 },
            { v: 'sistema-ok', t: 'Sistema que atende bem a operação', p: 5 },
        ],
    },
    {
        id: 'horas',
        titulo: 'Quantas horas por semana a equipe gasta com tarefas manuais e repetitivas?',
        ajuda: 'Some o tempo de todas as pessoas: digitar, copiar, conferir, responder a mesma pergunta.',
        tipo: 'radio',
        opcoes: [
            { v: '0-5', t: 'Menos de 5 horas', p: 20, h: 3 },
            { v: '5-15', t: '5 a 15 horas', p: 14, h: 10 },
            { v: '15-30', t: '15 a 30 horas', p: 8, h: 22 },
            { v: '30-60', t: '30 a 60 horas', p: 4, h: 45 },
            { v: '60+', t: 'Mais de 60 horas', p: 0, h: 60 },
            { v: 'nao-sei', t: 'Não sei estimar', p: 10, h: null },
        ],
    },
    {
        id: 'dificuldades',
        titulo: 'Quais são as principais dificuldades da operação?',
        ajuda: 'Marque até cinco.',
        tipo: 'checkbox',
        max: 5,
        opcoes: [
            { v: 'pedidos', t: 'Pedidos ou orçamentos que se perdem' },
            { v: 'digitacao', t: 'Digitar a mesma informação mais de uma vez' },
            { v: 'status', t: 'Clientes perguntando o status do pedido ou serviço' },
            { v: 'numeros', t: 'Não saber os números do negócio na hora' },
            { v: 'estoque', t: 'Controle de estoque' },
            { v: 'agenda', t: 'Agenda e horários' },
            { v: 'dono', t: 'Tudo depende do dono' },
            { v: 'whatsapp', t: 'Atendimento desorganizado no WhatsApp' },
            { v: 'cobranca', t: 'Cobrança e recebimentos' },
            { v: 'sistema-ruim', t: 'Sistema atual caro ou que não atende' },
        ],
    },
    {
        id: 'prioridade',
        titulo: 'Qual processo você gostaria de automatizar primeiro?',
        tipo: 'radio',
        opcoes: [
            { v: 'pedidos', t: 'Pedidos e orçamentos' },
            { v: 'atendimento', t: 'Atendimento ao cliente' },
            { v: 'agenda', t: 'Agenda e agendamentos' },
            { v: 'estoque', t: 'Estoque e compras' },
            { v: 'financeiro', t: 'Financeiro e cobrança' },
            { v: 'relatorios', t: 'Relatórios e indicadores' },
            { v: 'integracao', t: 'Integração entre sistemas' },
            { v: 'app', t: 'Um app para os clientes' },
            { v: 'nao-sei', t: 'Ainda não sei' },
        ],
    },
];


/** Oportunidade sugerida para cada dificuldade marcada. */
export const oportunidades = {
    pedidos: { t: 'Centralizar pedidos e orçamentos', d: 'Cada pedido registrado num sistema, com status e histórico, em vez de conversa e papel.', servico: 'desenvolvimento-de-sistemas' },
    digitacao: { t: 'Integrar os sistemas', d: 'A informação é digitada uma vez e aparece nos outros sistemas.', servico: 'integracao-de-sistemas' },
    status: { t: 'Mostrar o status ao cliente', d: 'Um link ou app onde o cliente acompanha o pedido sem precisar perguntar.', servico: 'desenvolvimento-de-aplicativos' },
    numeros: { t: 'Painel com os números do negócio', d: 'Indicadores atualizados, sem montar relatório na mão.', servico: 'desenvolvimento-de-sistemas' },
    estoque: { t: 'Estoque com baixa automática', d: 'A saída é registrada na venda ou no serviço, com alerta do que comprar.', servico: 'automacao-de-processos' },
    agenda: { t: 'Agenda online', d: 'Clientes e equipe vendo os mesmos horários, com confirmação automática.', servico: 'desenvolvimento-de-sistemas' },
    dono: { t: 'Processo registrado no sistema', d: 'Cada pessoa vê e faz a sua parte sem depender de você para cada decisão.', servico: 'desenvolvimento-de-sistemas' },
    whatsapp: { t: 'Organizar o atendimento', d: 'Mensagens automáticas de confirmação e status, e pedidos que saem da conversa para o sistema.', servico: 'automacao-de-processos' },
    cobranca: { t: 'Cobrança organizada', d: 'Lembretes automáticos e Pix com o valor certo.', servico: 'automacao-de-processos' },
    'sistema-ruim': { t: 'Sistema que segue o seu processo', d: 'Trocar ou complementar o sistema atual por um sob medida, com código seu e sem mensalidade de licença.', servico: 'desenvolvimento-de-sistemas' },
};

/** Solução sugerida para o processo que o visitante quer automatizar primeiro. */
export const sugestoes = {
    pedidos: { t: 'Sistema de pedidos e orçamentos com aprovação por link', servico: 'desenvolvimento-de-sistemas' },
    atendimento: { t: 'Automação do atendimento: confirmações, avisos de status e respostas frequentes', servico: 'automacao-de-processos' },
    agenda: { t: 'Agenda online com lembretes automáticos', servico: 'desenvolvimento-de-sistemas' },
    estoque: { t: 'Controle de estoque ligado às vendas e aos serviços', servico: 'desenvolvimento-de-sistemas' },
    financeiro: { t: 'Financeiro com lembretes de cobrança e conferência automática', servico: 'automacao-de-processos' },
    relatorios: { t: 'Painel de indicadores e relatórios que se montam sozinhos', servico: 'automacao-de-processos' },
    integracao: { t: 'Integração entre os sistemas que você já usa', servico: 'integracao-de-sistemas' },
    app: { t: 'Aplicativo para os seus clientes', servico: 'desenvolvimento-de-aplicativos' },
    'nao-sei': { t: 'Começar pela reunião inicial, sem custo, para identificar o processo com maior retorno', servico: null },
};

export const niveis = [
    { min: 0, nome: 'Inicial', d: 'A operação ainda depende muito de papel, conversa e memória. É onde organizar a informação num lugar só faz mais diferença.' },
    { min: 35, nome: 'Em organização', d: 'Já existe controle, mas espalhado em ferramentas que não conversam. O próximo passo é centralizar e acabar com a digitação repetida.' },
    { min: 60, nome: 'Estruturada', d: 'A base está organizada. As oportunidades estão em automatizar o que ainda é manual e integrar o que está separado.' },
    { min: 80, nome: 'Avançada', d: 'A operação já é bem digitalizada. O ganho vem de ajustes: integrações, indicadores e apps que melhoram a experiência do cliente.' },
];

export const diagnostico = () => {
    const caminho = '/diagnostico';
    const crumbs = [{ nome: 'Início', href: '/' }, { nome: 'Diagnóstico', href: caminho }];
    const corpo = html`
        <section class="hero hero-pagina hero-curto escuro">
            <div class="container">
                ${migalhas(crumbs)}
                ${rotulo('Ferramenta gratuita · 6 perguntas')}
                <h1>Descubra o potencial de digitalização <span class="destaque">da sua empresa.</span></h1>
                <p class="lead">Responda seis perguntas e veja o nível de maturidade digital da sua operação, onde estão as maiores oportunidades e quanto tempo a automação pode devolver. Leva cerca de dois minutos e nada é enviado sem você pedir.</p>
            </div>
        </section>

        <section class="claro diag-secao">
            <div class="container">
                <form class="diag" id="diag" novalidate>
                    <div class="diag-progresso" aria-hidden="true"><span id="diag-barra"></span></div>
                    <p class="diag-passo mono" id="diag-passo" aria-live="polite"></p>
                    ${perguntas.map((q, i) => html`<fieldset class="diag-pergunta" data-pergunta="${q.id}" data-indice="${i}"${q.max ? ` data-max="${q.max}"` : ''}>
                        <legend><span class="mono">${String(i + 1).padStart(2, '0')}</span>${q.titulo}</legend>
                        ${q.ajuda && html`<p class="diag-ajuda">${q.ajuda}</p>`}
                        <div class="diag-opcoes${q.opcoes.length > 8 ? ' diag-opcoes-2' : ''}">
                            ${q.opcoes.map((o) => html`<label class="diag-opcao"><input type="${q.tipo}" name="${q.id}" value="${esc(o.v)}"><span>${o.t}</span></label>`)}
                        </div>
                        <p class="diag-erro" role="alert" hidden>Escolha uma opção para continuar.</p>
                    </fieldset>`)}
                    <div class="diag-nav">
                        <button type="button" class="btn btn-secundario" id="diag-voltar" hidden>Voltar</button>
                        <button type="submit" class="btn btn-primario" id="diag-avancar">Ver meu diagnóstico</button>
                    </div>
                    <noscript><p class="diag-ajuda">O diagnóstico precisa de JavaScript para calcular o resultado. Se preferir, <a ${waAttrs('Olá! Conheci a NativaCode pelo site e gostaria de um diagnóstico da minha empresa.', 'diagnostico-noscript')}>fale com a gente no WhatsApp</a>.</p></noscript>
                </form>

                <script type="application/json" id="diag-dados">${JSON.stringify({ perguntas, oportunidades, sugestoes, niveis, servicos: Object.fromEntries(servicos.map((s) => [s.slug, s.nome])), segmentos: Object.fromEntries(segmentos.map((s) => [s.slug, s.nome])) }).replace(/</g, '\\u003c')}</script>
                <div class="diag-resultado" id="diag-resultado" hidden tabindex="-1" aria-labelledby="res-titulo"></div>

                <details class="diag-premissas">
                    <summary><span>Como o diagnóstico é calculado</span><span class="mais" aria-hidden="true">${icone('i-mais')}</span></summary>
                    <div>
                        <p><b>Nível de maturidade (0 a 100).</b> Soma de três partes: a forma de controle (até 50 pontos, pela média das ferramentas marcadas: papel 0, WhatsApp 1, planilhas 2, sistema pronto parcial 3, vários sistemas desconectados 3, sistema que atende 5, multiplicada por 10), o tempo em tarefas manuais (até 20 pontos, menos horas valem mais) e o número de dificuldades marcadas (até 30 pontos, 6 a menos por dificuldade). Faixas: até 34 inicial, 35 a 59 em organização, 60 a 79 estruturada, 80 ou mais avançada.</p>
                        <p><b>Horas que podem ser economizadas.</b> Usamos o ponto médio da faixa de horas informada (por exemplo, 10 horas para "5 a 15") e consideramos, como hipótese, que entre 30% e 50% desse tempo é de tarefas que dá para automatizar. O mês tem 4,3 semanas. Se você marcou "Não sei estimar", não mostramos esse número.</p>
                        <p><b>Importante:</b> é uma estimativa para orientar a conversa, não uma promessa de resultado. O potencial real depende do processo de cada empresa e só aparece depois da reunião inicial.</p>
                    </div>
                </details>
            </div>
        </section>
`;
    return {
        caminho,
        titulo: 'Diagnóstico gratuito de digitalização da sua empresa | NativaCode',
        descricao: 'Responda 6 perguntas e descubra o nível de maturidade digital da sua empresa, as maiores oportunidades de automação e quantas horas por semana dá para economizar.',
        tipo: 'diagnostico',
        slug: 'diagnostico',
        migalhas: crumbs,
        waMsg: 'Olá! Conheci a NativaCode pelo site e gostaria de um diagnóstico da minha empresa.',
        scripts: ['diagnostico.js'],
        corpo,
        schema: [
            {
                '@type': 'WebApplication',
                '@id': urlAbs(caminho) + '#ferramenta',
                name: 'Diagnóstico de digitalização da NativaCode',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web',
                isAccessibleForFree: true,
                offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
                provider: { '@id': urlAbs('/') + '#empresa' },
            },
        ],
    };
};
