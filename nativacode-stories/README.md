# NativaCode · Stories (30 dias)

Campanha de 90 Stories para o Instagram da NativaCode: 30 dias, 3 Stories por dia (atenção → desenvolvimento → interação), em PNG 1080 × 1920.

> A NativaCode não vende apenas software. Resolve problemas empresariais através da tecnologia.

As artes são HTML + CSS + SVG, renderizadas e exportadas pelo Google Chrome via Playwright. Não há dependência de APIs pagas nem de geração de imagens.

## Comandos

Requisitos: Node 20+ e Google Chrome instalado. Se não houver Chrome, rode `npx playwright install chromium`.

| O que fazer | Comando |
|---|---|
| Instalar dependências | `npm install` |
| Abrir o painel de visualização | `npm run painel` → http://localhost:4400 |
| Exportar todos os 90 Stories | `npm run exportar` |
| Exportar um dia específico | `npm run exportar -- --dia 5` (aceita lista: `--dia 5,6,7`) |
| Gerar o ZIP completo | `npm run zip` → `exports/nativacode-stories-completo.zip` |
| ZIP de um dia | `npm run zip -- --dia 5` |
| Regerar o calendário editorial | `npm run calendario` |
| Controle de qualidade | `npm run qa` |
| Folhas de revisão (miniaturas) | `node scripts/contact.mjs 1 30 3` → `exports/_revisao/` |

Os comandos rodam dentro de `nativacode-stories/`. No app do Claude, o painel também está em `.claude/launch.json` do site como `stories`.

## Painel

- Navegação por semana ou visão geral dos 30 dias, com os 3 Stories de cada dia lado a lado.
- Clique numa miniatura para abrir o Story em tamanho grande, com as áreas seguras e os espaços de figurinha destacados (só na prévia, nunca no PNG).
- **Editar textos:** a prévia atualiza enquanto você digita (rascunho no navegador). *Salvar e reexportar PNG* grava em `src/data/overrides.json` e regrava o arquivo em `exports/`. *Restaurar texto original* desfaz.
- Baixar PNG de cada Story, ZIP de cada dia e ZIP da campanha completa (com calendário e README).
- Copiar textos do Story ou do dia, pergunta e opções da enquete, texto da caixa de perguntas e URL do WhatsApp com mensagem pronta.
- Selos para Stories com enquete, caixa de perguntas, link ou imagem real.
- Marcar como publicado; o progresso fica salvo no navegador (localStorage).
- Botão **Instruções de publicação**.

## Estrutura

```
nativacode-stories/
├── src/
│   ├── story.html          canvas 1080x1920 (story.html?dia=1&s=1[&guides=1])
│   ├── components/         core.js (marca, tags, zonas, mockups), icons.js, art.js (ilustrações SVG), render.js (montagem e ajuste de texto)
│   ├── templates/          text.js, visual.js, interaction.js (32 layouts)
│   ├── data/               campanha.json (textos e layouts), overrides.json (edições), publicacao.json (instruções)
│   ├── styles/             tokens.css (design system), story.css (base), templates.css (layouts)
│   └── assets/             fontes (Poppins, JetBrains Mono), logos, capturas reais, real/ (fotos a fornecer)
├── exports/dia-01 … dia-30/  01-atencao.png · 02-desenvolvimento.png · 03-interacao.png
├── scripts/                export, zip, server (painel), calendar, qa, contact
├── preview/                painel de visualização
├── calendario-editorial.json
└── calendario-editorial.md
```

## Design system

`src/styles/tokens.css` centraliza tudo: fundo `#1C1C1E`, destaque `#14FFEC`, texto branco, cinza claro `#B4B4BB`, Poppins (300–800) e JetBrains Mono para rótulos, escala tipográfica (300 / 124 / 100 / 78 / 58 / 50 / 44 / 36 / 30 px), espaçamentos em múltiplos de 8 e áreas seguras do Instagram (250 px no topo, 340 px na base, 96 px nas laterais).

Componentes reutilizáveis: barra de marca, títulos com destaque (`*texto*` vira ciano), ícones SVG, cartões, comparação antes/depois, números em destaque, contas, fluxogramas, linha do tempo, mockups de celular e notebook, CTAs, zonas reservadas para figurinhas nativas e espaços reservados para imagens reais.

Para editar um texto direto no código, altere `src/data/campanha.json` e rode `npm run exportar -- --dia N`. Textos longos são reduzidos automaticamente para caber, sem sair das margens; `npm run qa` confere margens, cortes, tamanho mínimo de fonte e resolução.

## Imagens reais

| Story | Situação |
|---|---|
| Dia 13 · 2 (bastidores) | **Falta.** Salve uma foto real do ambiente de trabalho em `src/assets/real/dia-13-bastidores.jpg` e rode `npm run exportar -- --dia 13`. Até lá o PNG mostra um espaço reservado identificado. |
| Dia 12 · 2 (notebook) | Opcional: `src/assets/real/dia-12-desktop.png`. Sem ela, a tela mostra só a marca (nenhuma interface fictícia). |
| Dias 11, 12, 14, 26 | Capturas reais do AprovaBox e do Navega Fácil, as mesmas publicadas no site. |
| Dias 27 · 1 e 3 | Foto real do fundador publicada no site (`src/assets/img/gustavo.jpg`). |

## Regras seguidas

Nenhum cliente, depoimento ou resultado inventado. Simulações e cenários aparecem identificados ("Simulação ilustrativa", "Cenário ilustrativo"). AprovaBox e Navega Fácil aparecem como produtos da NativaCode, sem citar clientes. Integração sempre condicionada a análise técnica. Nenhuma enquete ou botão desenhado: os Stories de interação deixam a área livre para a figurinha nativa.
