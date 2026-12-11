# Site da NativaCode

HTML estático gerado por um script Node sem dependências. O Cloudflare publica a raiz do
repositório como antes (`wrangler.jsonc`); os arquivos de `src/` e `scripts/` ficam fora da
publicação (`.assetsignore`).

```bash
npm run build    # gera as páginas, sitemap.xml e llms.txt a partir de src/
npm run check    # verifica links, âncoras, headings, alt, meta tags, JSON-LD e sitemap
npm test         # build + check
npm run serve    # http://localhost:4321, com as mesmas regras de URL do Cloudflare
```

**Não edite os `.html` da raiz à mão:** eles são sobrescritos no build. Edite `src/` e rode `npm run build`.
Depois do build, faça commit dos arquivos gerados junto com a mudança em `src/`.

## Onde mudar cada coisa

| O quê | Arquivo |
|---|---|
| Contato, WhatsApp, fundador, CNPJ, Instagram | `src/data/site.mjs` |
| Condições comerciais (prazo, garantia, preço mínimo) | `src/data/site.mjs` → `condicoes` |
| Serviços e landing pages (`/desenvolvimento-de-…`) | `src/data/servicos.mjs` |
| Segmentos (`/solucoes/…`) | `src/data/segmentos.mjs` |
| Projetos e estudos de caso (`/projetos/…`) | `src/data/projetos.mjs` |
| FAQ da home | `src/data/faq.mjs` |
| Depoimentos, logos, avaliações, vídeos, resultados | `src/data/prova-social.mjs` |
| Perguntas e pesos do diagnóstico | `src/pages/diagnostico.mjs` |
| Visual | `src/css/site.css` |

### Prova social

Os componentes já existem e aparecem sozinhos quando houver item com `autorizado: true` em
`src/data/prova-social.mjs`. Enquanto tudo estiver vazio, a seção não é renderizada.
Só publique o que for verificável e tiver autorização por escrito.

### Novo projeto ou estudo de caso

Acrescente um item em `src/data/projetos.mjs`. `tipo: 'cliente'` cria o grupo "Projetos para
clientes" em `/projetos`. `resultados` só com números medidos e a fonte; quando houver,
troque `beneficiosTipo` para `'medidos'`.

## Analytics (GA4, GTM, Google Ads, Meta Pixel)

Copie `.env.example` para `.env` (fica fora do git), preencha os IDs que existirem e rode o build.
Sem nenhum ID, o site não carrega rastreamento e não mostra aviso de cookies.

- As tags só carregam depois do "Aceitar" no aviso de cookies (Consent Mode v2 começa negado).
- Eventos enviados ao `dataLayer`: `whatsapp_click`, `contact_form_submit`, `diagnostic_start`,
  `diagnostic_complete`, `portfolio_view`, `service_view`, `cta_click`, `scroll_depth`.
  Todos levam `pagina_tipo` e `pagina_slug`; `whatsapp_click` leva `origem` (de onde foi o clique).
- Com GTM, crie as tags no próprio GTM a partir desses eventos. Sem GTM, o GA4 recebe os eventos
  direto e o Meta Pixel recebe `Contact` (WhatsApp e formulário) e `Lead` (diagnóstico concluído).
