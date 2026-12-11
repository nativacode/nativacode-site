// Prova social. Todos os componentes já estão prontos no site, mas cada bloco só aparece
// quando tem pelo menos um item com `autorizado: true`. A seção inteira fica oculta enquanto
// tudo estiver vazio.
//
// Regra: só publique o que for verificável e tiver autorização por escrito do cliente.
// Guarde a autorização (e-mail ou mensagem) junto com o projeto.

/**
 * Depoimentos.
 * { nome: 'Fulano de Tal', cargo: 'Sócio', empresa: 'Oficina X', cidade: 'Blumenau/SC',
 *   texto: 'O que a pessoa disse, com as palavras dela.', foto: '/assets/img/clientes/fulano.webp',
 *   projeto: 'aprovabox', autorizado: true }
 */
export const depoimentos = [];

/**
 * Logos de empresas atendidas (SVG ou WebP em /assets/img/clientes/).
 * { nome: 'Empresa X', arquivo: '/assets/img/clientes/empresa-x.svg', url: 'https://...', autorizado: true }
 */
export const logos = [];

/**
 * Avaliação pública (ex.: Perfil da Empresa no Google). Preencha com os números da página da avaliação.
 * Quando `nota` e `total` estiverem preenchidos, o site mostra o bloco e o schema AggregateRating.
 */
export const avaliacao = { nota: null, total: null, fonte: 'Google', url: '', autorizado: false };

/**
 * Vídeos demonstrativos ou depoimentos em vídeo. Prefira YouTube (não pesa no site).
 * { titulo: 'AprovaBox em 60 segundos', youtubeId: 'xxxxxxxxxxx', descricao: '...', autorizado: true }
 */
export const videos = [];

/**
 * Resultados medidos. Só números reais, com a fonte da medição.
 * { numero: '32%', descricao: 'mais orçamentos aprovados em 60 dias', projeto: 'aprovabox',
 *   fonte: 'Painel do AprovaBox da Oficina X, jan a mar/2027', autorizado: true }
 */
export const resultados = [];

/**
 * Projetos entregues para clientes (quando o cliente autorizar citar).
 * { nome: 'Sistema de encomendas', cliente: 'Padaria X', cidade: 'Joinville/SC', ano: 2027, autorizado: true }
 */
export const entregues = [];

const ok = (lista) => lista.filter((i) => i.autorizado === true);

export const provaSocial = {
    depoimentos: ok(depoimentos),
    logos: ok(logos),
    videos: ok(videos),
    resultados: ok(resultados),
    entregues: ok(entregues),
    avaliacao: avaliacao.autorizado && avaliacao.nota && avaliacao.total ? avaliacao : null,
};

export const temProvaSocial = Object.values(provaSocial).some((v) => (Array.isArray(v) ? v.length > 0 : Boolean(v)));
