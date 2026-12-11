// Perguntas frequentes da home, agrupadas. As respostas repetem as condições comerciais
// já praticadas (site.mjs → condicoes). Não acrescente promessa nova sem confirmar com a empresa.

export const faqGrupos = [
    {
        titulo: 'Preço e pagamento',
        itens: [
            { q: 'Quanto custa desenvolver um sistema personalizado?', a: 'Depende do escopo. Uma automação ou integração pontual começa em torno de R$ 3 mil; sistemas que rodam a operação inteira a gente orça depois da conversa. Sempre com preço fechado e pagamento por etapa.' },
            { q: 'Como funciona o pagamento?', a: 'Em partes, conforme cada etapa fica pronta. As etapas e o valor de cada uma vão escritos na proposta, antes de começar.' },
            { q: 'Existe cobrança de mensalidade?', a: 'O sistema sob medida não tem mensalidade de licença, porque o código é seu. Os custos que podem se repetir são o servidor, que vai escrito na proposta e costuma ser baixo, e o suporte mensal, se você quiser contratar depois da garantia. Nos produtos prontos da NativaCode, como o AprovaBox, o acesso é liberado por empresa; fale com a gente para saber as condições.' },
            { q: 'Minha empresa é pequena. Vale a pena investir?', a: 'Depende do tamanho do problema, não da empresa. Uma automação pontual começa em torno de R$ 3 mil, e a calculadora desta página mostra quanto o processo manual custa hoje. Se não valer a pena, a gente diz isso na reunião inicial.' },
            { q: 'Emite nota fiscal?', a: 'Sim. Todo projeto tem contrato e nota fiscal.' },
        ],
    },
    {
        titulo: 'Prazo e processo',
        itens: [
            { q: 'Quanto tempo demora para ficar pronto?', a: 'A primeira versão funcionando aparece em 2 a 3 semanas. O prazo total vai escrito na proposta.' },
            { q: 'Posso começar com uma versão mais simples?', a: 'Pode. O desenvolvimento já é organizado assim: a primeira versão entra em uso em 2 a 3 semanas, você usa no dia a dia e as próximas etapas partem do que funcionou.' },
            { q: 'Preciso entender de tecnologia?', a: 'Não. Você explica como sua empresa funciona hoje, a gente traduz isso em sistema e treina a sua equipe na entrega.' },
            { q: 'Qual a diferença entre contratar um sistema pronto e desenvolver um personalizado?', a: 'O sistema pronto é mais rápido de começar e serve bem quando o seu processo é igual ao da maioria. O personalizado faz sentido quando a empresa precisa se adaptar ao sistema, paga por recursos que não usa ou junta várias ferramentas para fechar o dia: ele é construído sobre o seu processo, e o código é seu. Às vezes a resposta certa é um sistema pronto, e a gente fala isso na reunião inicial.' },
            { q: 'É possível integrar com sistemas que já utilizo?', a: 'É. Se o sistema tem API, banco de dados ou exportação de arquivo, dá para fazer ele conversar com o resto, inclusive ERPs grandes como Totvs e SAP e sistemas antigos sem documentação. Se ainda não integramos com o seu, a gente estuda antes e diz na proposta como vai fazer.' },
            { q: 'Vocês atendem empresas de outras cidades?', a: 'Sim. Presencial em Blumenau e no Vale do Itajaí, online para o Brasil todo.' },
            { q: 'Vocês fazem qualquer coisa?', a: 'A gente não começa nenhum projeto sem entender o problema antes. Às vezes, na primeira conversa, a resposta é que você precisa arrumar o processo, e um sistema novo não ajudaria.' },
        ],
    },
    {
        titulo: 'Propriedade e segurança',
        itens: [
            { q: 'O sistema será realmente meu?', a: 'Será. Código e dados são da sua empresa. Se um dia você quiser seguir com outra pessoa, a gente entrega tudo.' },
            { q: 'Terei acesso ao código-fonte?', a: 'Sim. O código-fonte é da sua empresa e é entregue a você.' },
            { q: 'Onde fica hospedado e quem paga?', a: 'Em nuvem, de preferência numa conta no nome da sua empresa. O custo de servidor costuma ser baixo e vai escrito na proposta, para não ter surpresa depois.' },
            { q: 'E os dados da minha empresa?', a: 'Ficam protegidos. A gente segue a LGPD: os dados são usados só para o projeto, com acesso restrito a quem trabalha nele, e ficam de preferência numa conta no nome da sua empresa.' },
            { q: 'Assinam acordo de confidencialidade (NDA)?', a: 'Sim. Se a sua empresa preferir, a gente assina antes da primeira reunião, no modelo de vocês ou no nosso.' },
        ],
    },
    {
        titulo: 'Depois da entrega',
        itens: [
            { q: 'Existe suporte após a entrega?', a: 'Existe. Nos 90 dias depois da entrega, erro no que a gente construiu é corrigido sem custo. Depois disso, dá para seguir com suporte mensal ou por chamado.' },
            { q: 'E se eu precisar de algo novo depois?', a: 'Funcionalidade nova ou mudança de escopo não entra na garantia. A gente orça à parte, com preço fechado e combinado antes de fazer.' },
        ],
    },
];
