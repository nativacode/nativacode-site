// Projetos e estudos de caso. Cada item vira um card em /projetos e uma página em /projetos/<slug>.
//
// tipo:    'produto' (produto próprio da NativaCode) | 'cliente' (projeto comercial para um cliente)
// estagio: 'no-ar' | 'desenvolvimento'
//
// Regras para preencher:
// - Funcionalidades: só o que existe no produto (conferido no README de cada repositório).
// - resultados: só números medidos e autorizados, com fonte. Vazio = a página explica que ainda não há.
// - beneficiosTipo: 'esperados' enquanto não houver medição; 'medidos' quando os resultados forem reais.
// - Projeto de cliente só entra com autorização por escrito para publicar o nome.

export const projetos = [
    {
        slug: 'aprovabox',
        nome: 'AprovaBox',
        tipo: 'produto',
        estagio: 'no-ar',
        segmento: 'Oficinas mecânicas e auto elétricas',
        segmentoSlug: 'oficinas-mecanicas',
        resumo: 'Orçamento montado no celular, aprovado pelo cliente por link no WhatsApp e acompanhado até a entrega, com estoque e Pix.',
        titulo: 'AprovaBox: sistema de orçamentos para oficinas | NativaCode',
        descricao: 'Estudo de caso do AprovaBox, web app da NativaCode para oficinas mecânicas: orçamento por link no WhatsApp, aprovação item a item, Pix, estoque e retornos.',
        h1: 'AprovaBox: do orçamento no bloquinho ao <span class="destaque">aprovado pelo WhatsApp.</span>',
        link: { href: 'https://aprovabox.nativacode.com.br', rotulo: 'Abrir o AprovaBox' },
        wa: 'Olá! Conheci o AprovaBox pelo site da NativaCode e gostaria de usar na minha oficina.',
        ctaWa: 'Quero na minha oficina',
        imagens: [
            { src: '/assets/img/aprovabox-painel.webp', alt: 'Painel do AprovaBox com valor aprovado no mês, taxa de aprovação e orçamentos aguardando o cliente' },
            { src: '/assets/img/aprovabox-cliente.webp', alt: 'Página do orçamento que o cliente recebe pelo WhatsApp, com itens, fotos e botão para aprovar' },
        ],
        contexto: 'Oficinas mecânicas e auto elétricas vivem de orçamento. O mecânico avalia o carro, monta o valor e espera o cliente dizer sim. Na maioria das oficinas pequenas, esse orçamento ainda sai no bloquinho de papel ou numa mensagem solta no WhatsApp.',
        desafio: [
            'O cliente demora a responder e o orçamento fica parado sem ninguém lembrar dele.',
            'Quando o valor é alto, o cliente recusa tudo, mesmo que parte do serviço seja urgente.',
            'Sem registro, aparece o "eu não autorizei esse serviço" na hora de pagar.',
            'O cliente liga para saber se o carro ficou pronto, e a oficina não sabe o que precisa comprar de peça.',
        ],
        solucao: 'Um web app instalável (PWA) que a oficina usa no celular, sem baixar da loja. O mecânico monta o orçamento com catálogo de peças e mão de obra, fotos e desconto, e manda um link pelo WhatsApp. O cliente vê tudo no celular dele, escolhe o que fazer agora e aprova com um toque.',
        funcionalidades: [
            { t: 'Orçamento pelo link', d: 'Itens marcados como urgente, recomendado ou pode esperar, com foto em cada item e prazo para ficar pronto.' },
            { t: 'Aprovação item a item', d: 'O cliente desmarca o que quer deixar para depois e o total se ajusta na hora.' },
            { t: 'Comprovante de autorização', d: 'Data, hora, aparelho e uma cópia dos itens e do valor no momento da aprovação, também em PDF.' },
            { t: 'Pix com o valor aprovado', d: 'Copia e cola gerado com o valor certo, direto na chave da oficina.' },
            { t: 'Estoque com baixa automática', d: 'A peça aprovada sai do estoque sozinha e o painel mostra o que falta comprar.' },
            { t: 'Painel do dono', d: 'Valor aprovado no mês, taxa de aprovação, tempo até aprovar e orçamentos parados com botão de lembrete.' },
            { t: 'Retornos e campanhas', d: 'Serviços adiados e revisões agendadas voltam como lembrete; clientes sumidos recebem mensagem pronta.' },
            { t: 'Garantia e avaliação', d: 'Garantia com datas no link e no PDF, e pedido de avaliação no Google depois da entrega.' },
        ],
        beneficiosTipo: 'esperados',
        beneficios: [
            { t: 'Menos orçamento recusado inteiro', d: 'Com a aprovação item a item, o cliente pode aprovar o urgente e deixar o resto para depois.' },
            { t: 'Fim do "eu não autorizei"', d: 'Cada aprovação fica registrada com data, hora e aparelho.' },
            { t: 'Recebimento mais rápido', d: 'O Pix já sai com o valor aprovado, no mesmo link.' },
            { t: 'Cliente voltando', d: 'O que ficou para depois volta como oportunidade de venda.' },
        ],
        resultados: [],
        tecnologia: ['Next.js', 'TypeScript', 'Supabase (Postgres)', 'PWA', 'Multiempresa com dados separados por oficina'],
        selos: ['No ar', 'iPhone e Android', 'Sem baixar da loja'],
        servicos: ['desenvolvimento-de-sistemas', 'desenvolvimento-de-saas', 'automacao-de-processos'],
    },
    {
        slug: 'navega-facil',
        nome: 'Navega Fácil',
        tipo: 'produto',
        estagio: 'no-ar',
        segmento: 'Marinas e operações náuticas',
        segmentoSlug: 'marinas',
        resumo: 'Agenda de navegações, operação de pátio, combustível, caixa e relatórios da marina num sistema só, no celular e no computador.',
        titulo: 'Navega Fácil: sistema de gestão de marinas | NativaCode',
        descricao: 'Estudo de caso do Navega Fácil, app de gestão de marinas da NativaCode publicado na App Store e no Google Play: agendamento, pátio, combustível, caixa e relatórios.',
        h1: 'Navega Fácil: da prancheta da marina para a <span class="destaque">App Store e o Google Play.</span>',
        link: { href: 'https://xn--navegafcil-y4a.com', rotulo: 'Conhecer o Navega Fácil' },
        lojas: [
            { href: 'https://apps.apple.com/br/app/navega-f%C3%A1cil/id6807552938', rotulo: 'App Store' },
            { href: 'https://play.google.com/store/apps/details?id=br.com.nativacode.navegafacil&hl=pt_BR', rotulo: 'Google Play' },
        ],
        wa: 'Olá! Conheci o Navega Fácil pelo site da NativaCode e gostaria de conversar sobre a minha marina.',
        ctaWa: 'Falar sobre a minha marina',
        imagens: [
            { src: '/assets/img/navega-home.webp', alt: 'Tela inicial do app Navega Fácil para o cliente da marina, com agendamento e previsão do tempo' },
            { src: '/assets/img/navega-painel.webp', alt: 'Painel do gestor da marina no Navega Fácil' },
            { src: '/assets/img/navega-operacional.webp', alt: 'Tela operacional do pátio no Navega Fácil, com descida e subida de embarcações' },
        ],
        contexto: 'Uma marina coordena muita coisa ao mesmo tempo: clientes que querem navegar, embarcações que precisam descer e subir, combustível, serviços de lavação, mensalidades e o caixa do dia.',
        desafio: [
            'Agenda, pátio, combustível e a conta do cliente ficam divididos entre caderno, WhatsApp e sistemas que não se falam.',
            'Uma das marinas que ouvimos resumiu o sistema que usava assim: “cai e para a marina”.',
            'O cliente liga para agendar e não sabe se o tempo vai permitir sair.',
            'O gestor só descobre no fechamento o que foi consumido e o que ficou sem cobrar.',
        ],
        solucao: 'Um sistema só, com uma visão para cada pessoa da marina. O cliente agenda pelo celular, o pátio registra a operação na hora e o gestor acompanha tudo em tempo real, no celular ou no computador.',
        funcionalidades: [
            { t: 'Agendamento pelo cliente', d: 'O cliente agenda a navegação pelo app, já vendo a previsão do tempo.' },
            { t: 'Operação de pátio', d: 'Descida e subida da embarcação registradas com fotos, na hora em que acontecem.' },
            { t: 'Serviços e consumo', d: 'Lavação, giro, combustível e produtos lançados na conta do cliente.' },
            { t: 'Caixa', d: 'Fechamento em PIX, cartão ou dinheiro.' },
            { t: 'Estoque, mensalidades e relatórios', d: 'O gestor acompanha combustível, produtos e quem está em dia.' },
            { t: 'Funciona sem internet', d: 'O app continua funcionando offline e sincroniza quando a conexão volta.' },
        ],
        beneficiosTipo: 'esperados',
        beneficios: [
            { t: 'Menos ligação para agendar', d: 'O cliente resolve pelo app, a qualquer hora.' },
            { t: 'Consumo cobrado', d: 'O que sai do pátio entra na conta na hora, sem depender de anotação.' },
            { t: 'Operação que não para', d: 'O app segue funcionando mesmo sem internet no píer.' },
            { t: 'Gestão em tempo real', d: 'Caixa, estoque e mensalidades à vista, sem esperar o fim do mês.' },
        ],
        resultados: [],
        tecnologia: ['Kotlin Multiplatform', 'Compose Multiplatform', 'iOS, Android e desktop com um código só', 'Backend Ktor', 'Tempo real', 'Offline'],
        selos: ['App Store', 'Google Play', 'Desktop liberado no contrato'],
        servicos: ['desenvolvimento-de-aplicativos', 'desenvolvimento-de-saas'],
    },
];

export const projetoPorSlug = Object.fromEntries(projetos.map((p) => [p.slug, p]));

export const rotuloTipo = { produto: 'Produto próprio', cliente: 'Projeto para cliente' };
export const rotuloEstagio = { 'no-ar': 'No ar', desenvolvimento: 'Em desenvolvimento' };
