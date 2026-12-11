// Dados da empresa usados em todas as páginas.
// Tudo aqui precisa ser verdadeiro: é o que aparece no site, no schema e no llms.txt.

export const site = {
    nome: 'NativaCode',
    url: 'https://nativacode.com.br/',
    slogan: 'Tecnologia que resolve',
    whatsapp: '5547920069763',
    telefoneExibicao: '(47) 92006-9763',
    telefoneSchema: '+55-47-92006-9763',
    email: 'nativacode@gmail.com',
    cidade: 'Blumenau',
    uf: 'SC',
    atendimento: 'Presencial em Blumenau e no Vale do Itajaí, online para o Brasil todo',
    fundador: {
        nome: 'Gustavo Stelle Cunha',
        cargo: 'Fundador',
        // Informado pela empresa no briefing de 18/11/2026. Atualize quando mudar.
        anosExperiencia: 'mais de seis anos',
        foto: '/assets/img/gustavo.jpg?v=2',
        fotoWebp: '/assets/img/gustavo.webp?v=2',
    },
    // Ainda não confirmados: aparecem no rodapé e no schema só quando preenchidos.
    cnpj: '',
    instagram: '', // ex.: 'https://www.instagram.com/nativacode'
    googleMeuNegocio: '', // link do Perfil da Empresa no Google
    ogImage: '/assets/img/og.png?v=2',
    atualizado: '2026-11-18',
};

/** Mensagem padrão do WhatsApp (o visitante não veio de nenhuma página específica). */
export const waPadrao = 'Olá! Conheci a NativaCode pelo site e gostaria de conversar sobre uma solução personalizada para minha empresa.';

/** Condições comerciais em vigor. Mudou alguma? Mude aqui e o site inteiro acompanha. */
export const condicoes = {
    reuniao: 'Reunião inicial sem custo e sem compromisso',
    proposta: 'Proposta com preço fechado em até 48h',
    primeiraVersao: '2 a 3 semanas',
    garantiaDias: 90,
    precoMinimo: 'R$ 3 mil',
};

export const menu = [
    { href: '/servicos', rotulo: 'Serviços' },
    { href: '/projetos', rotulo: 'Projetos' },
    { href: '/solucoes', rotulo: 'Segmentos' },
    { href: '/#como-funciona', rotulo: 'Como funciona' },
    { href: '/#faq', rotulo: 'Dúvidas' },
];
