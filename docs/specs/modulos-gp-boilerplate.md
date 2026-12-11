# Spec: Módulos e infraestrutura do gp-vue-boilerplate no site
Data: 11/12/2026
Branch: `feat/modulos-gp-boilerplate`
Origem: `../site/gp-vue-boilerplate-main` (Grabarz & Partner, licença MIT, Nuxt 3)

## Contexto
O gp-vue-boilerplate é um template de infraestrutura Nuxt 3 (i18n, SEO, Pinia, nuxt-booster, lint),
com conteúdo lorem ipsum e sem identidade visual própria. O site atual já é Vue 3 + Vite + vite-ssg,
com a UI do Claude Design, kit `src/components/base/` e suíte Vitest. Decisão: **não migrar para Nuxt**.
Trazemos do template só as partes que agregam, reescritas na stack atual e na identidade da marca:

1. Módulos de página (Stage, TextImage, FullText, SinglePicture).
2. Páginas montadas por JSON (lista de módulos + dados), como `content/pages` do template.
3. Qualidade de código (ESLint, Prettier, Stylelint, commitlint, husky + lint-staged).
4. Performance de imagem (variações responsivas geradas no build, no espírito do nuxt-booster).

## Fluxo
**Quem edita conteúdo:** abre `src/content/paginas/<pagina>.json`, muda texto/ordem/módulos, roda
`npm run dev`. Se o JSON estiver errado, o dev/build/teste falha dizendo arquivo, módulo e campo.
**Visitante:** nada muda visualmente; as fotos chegam em AVIF/WebP no tamanho da tela, com lazy load.
**Quem commita:** o pre-commit formata e lint os arquivos tocados; mensagem fora do padrão
Conventional Commits é recusada.

## Decisões de design (entrevista)
| Tema | Decisão |
|---|---|
| Escopo | Partes úteis do template; stack Vue 3 + Vite + vite-ssg mantida. Nuxt, i18n, Pinia ficam fora |
| Telas em JSON | Home, Sobre, Método, Diagnóstico, Privacidade, Obrigado e 404. **Blog, artigos, pilares e Raio-X ficam como estão** |
| Aceite visual | Idêntico ao atual: mesmo HTML semântico, textos, links, CTAs e tracking. Testes atuais passam **sem alterar expectativas**. Snapshot de HTML gravado antes da migração e print antes/depois |
| JSON inválido | Quebra dev, build e testes, com mensagem `arquivo › components[i] › campo` |
| Texto rico no JSON | Markdown via `markdown-it` (já é dependência) com `html: false`. Sem `v-html` de HTML cru vindo do JSON |
| Vídeo | StageVideo/SingleVideo fora por ora (feature própria quando houver material) |
| Visual dos módulos | Identidade Marketing na Pele (tokens de `main.css`, `v-reveal`). Só estrutura/comportamento vem do template |
| Documentação | Criar Storybook (`.storybook/`, `storybook`, `build-storybook`, `ComoUsar.mdx`) **e** manter `/guia-de-componentes` |
| Lint | Config + autofix em todo o código num **commit só de formatação** (`style:`), sem mudança de comportamento |
| Imagens | Geradas no build (sharp, `scripts/imagens.js` + plugin no `vite.config.js`; manifesto de dimensões versionado em `src/data/imagens.json`): AVIF + WebP em 480/960/1440/1920 px, `srcset`/`sizes`, `loading="lazy"`, `width`/`height`. Hero/LCP com `loading="eager"` e `fetchpriority="high"`. Originais em `public/fotos` intactas |
| Licença | Código adaptado do template leva crédito MIT (`THIRD_PARTY_NOTICES.md` + comentário no topo do arquivo) |
| Git | Nunca commitar na `main`. Pendências atuais (README, spec do redesign, H1 da Home) vão para `fix/home-h1-clientes-certos`; a feature sai dessa branch para que a Home migrada já tenha o H1 novo |

## Mudança de decisão (11/12/2026): layout do template nas telas
O aceite "idêntico ao atual" foi **revogado** pelo usuário: migrar sem mudar nada na tela não entregava o que ele esperava do
template. As telas passam a usar os layouts do gp-vue-boilerplate (Stage, TextImage, FullText, SinglePicture), na identidade
da marca. Textos, links, CTAs (destino e `posicao` do tracking), SEO e um H1 por tela continuam iguais; o golden é regravado
de propósito a cada tela que muda de layout, e só o snapshot do `<main>` pode mudar (o do `<head>` não).
- [x] [CF-22] Sobre, Método e Diagnóstico abrem com `ModuloStage` (foto cheia + H1 sobreposto + apoio + CTA). Sobre segue com
  `ModuloTextoCompleto`; Método com `ModuloTextoImagem` ("Como funciona", passos em lista numerada ao lado da foto 04) + Jornada;
  Diagnóstico troca "O que você recebe" por `ModuloTextoImagem` (foto 28, à esquerda) — Testes: cada tela abre com
  `section.modulo-stage` com o único H1; composição de módulos esperada em `paginasReais`; Método mantém 4 passos e 6 etapas.
  Perdas visuais aceitas: rótulo acima do H1 e a palavra em amarelo do H1 do Diagnóstico (o Stage não tem esses campos).
  `SecaoSobre`, `SecaoMetodoTopo`, `SecaoDiagnosticoTopo` e `SecaoListaSimples` ficaram sem uso (remover na CF-20).

## Componentes da plataforma
- **Reutilizados do kit:** HeroEscuro, MuralDores, PassosNumerados, BannerCta, CtaButton, BaseButton, BaseDetails, AuthorBox, Breadcrumb, TracoMarca, SkipLink.
- **Novos em `base/`** (cada um com teste Vitest + story + entrada no `ComoUsar.mdx` + seção no guia):
  `BaseImagem` (picture responsiva), `ModuloStage`, `ModuloTextoImagem`, `ModuloTextoCompleto`, `ModuloImagem`.
- **Infra da feature:** `src/lib/paginas.js` (registro de módulos + validação), `src/components/PaginaModular.vue` (renderizador).
- Componentes de seção hoje escritos à mão dentro das views (blocos da Home etc.) viram módulos registrados,
  migração 1:1. Variações com layout próprio que não couberem ficam listadas no relatório final.

## Tarefas (fatiadas em TDD)

### Fase 0 — Git e qualidade
- [x] [CH-00] Branch `fix/home-h1-clientes-certos` a partir da `main` com as 3 alterações pendentes commitadas; `feat/modulos-gp-boilerplate` sai dela — Testes: suíte atual verde nas duas branches
- [x] [CF-01] ESLint (flat config, plugin vue, security, no-secrets), Prettier, Stylelint, scripts `lint`, `lint:fix`, `format` — Testes: `npm run lint` sai 0 após o autofix; commit `style:` separado só com formatação; suíte atual verde sem alterar expectativas
- [x] [CF-02] husky + lint-staged + commitlint (Conventional Commits) — Testes: commit com mensagem `blah` é recusado; `feat: x` passa; arquivo com erro de lint bloqueia o commit
- [x] [CI-01] Lint não pode mudar comportamento — Testes: snapshots de HTML das 7 telas (gravados antes do autofix) continuam iguais

### Fase 1 — Storybook e imagem
- [x] [CF-03] Bootstrap Storybook (Vue 3 + Vite) com tokens/fontes de `main.css` e `ComoUsar.mdx` — Testes: `npm run build-storybook` sai 0
- [x] [CF-04] Pipeline de imagem no build + `BaseImagem` — Testes: renderiza `<picture>` com `<source type="image/avif">` e `image/webp`, `srcset` com 4 larguras, `sizes` padrão, `width`/`height`, `loading="lazy"` e `decoding="async"`; prop `prioridade` gera `loading="eager"` + `fetchpriority="high"`; respeita `comBase()`
- [x] [CI-02] `BaseImagem` sem `alt` e sem `decorativa` — Testes: falha (erro em dev, teste vermelho); com `decorativa` sai `alt=""` e `aria-hidden` no figure quando aplicável
- [x] [CI-03] Foto inexistente em `public/fotos` referenciada em JSON/dados — Testes: validação acusa o caminho e o build falha
- [x] [CF-05] Migrar 1:1 os `<img>` atuais (hero, artigos, polaroides, Guto) para `BaseImagem` — Testes: a11y (axe) e SEO atuais verdes; nenhuma imagem sem `width`/`height`

### Fase 2 — Módulos do template, na identidade da marca
- [x] [CF-06] `ModuloStage` (imagem cheia + título + linha de apoio + CTA opcional, H1 só se `nivel=1`) — Testes: heading no nível certo, imagem com prioridade, CTA usa `CtaButton` com `posicao`
- [x] [CF-07] `ModuloTextoCompleto` (título + markdown) — Testes: markdown vira HTML; `<script>`/HTML cru é escapado; links externos ganham `rel="noopener"`
- [x] [CF-08] `ModuloTextoImagem` (texto + imagem, lado `esquerda|direita`) — Testes: ordem visual muda, ordem do DOM (texto primeiro) não muda
- [x] [CF-09] `ModuloImagem` (figura única + legenda opcional) — Testes: `figcaption` só com legenda
- [x] [CI-04] Props inválidas nos módulos (`lado` fora do enum, título vazio) — Testes: validator da prop recusa e o módulo não renderiza heading vazio

### Fase 3 — Páginas por JSON
- [x] [CF-10] `lib/paginas.js`: registro de módulos (novos + wrappers do kit: HeroEscuro, MuralDores, PassosNumerados, BannerCta e seções atuais) com schema de campos obrigatórios — Testes: `validarPagina(json, arquivo)` aceita JSON válido e retorna lista normalizada
- [x] [CF-11] `PaginaModular.vue` renderiza a lista em ordem, aplica SEO (`useSeo`) a partir de `seo` do JSON — Testes: ordem dos módulos, título/descrição/canonical corretos
- [x] [CI-05] Módulo desconhecido — Testes: erro `home.json › components[2] › "ModuloX" não existe`
- [x] [CI-06] Campo obrigatório ausente ou tipo errado — Testes: erro com arquivo, índice e campo
- [x] [CI-07] `components` vazio ou `seo` ausente — Testes: erro
- [x] [CF-12] Plugin Vite valida todos os `src/content/paginas/*.json` no início do dev/build — Testes: build falha com JSON inválido de fixture; passa com os reais
- [x] [CF-13] Gravar snapshots de HTML das 7 telas **antes** de migrar (golden) — Testes: snapshots criados no estado atual
- [x] [CF-14] Migrar Sobre — Testes: snapshot igual; testes de páginas/a11y/SEO/tracking sem alterar expectativas
- [x] [CF-15] Migrar Método — idem
- [x] [CI-09] Marcador `{{negocio.x}}` inexistente ou fora da lista permitida — Testes: erro `arquivo › components[i] › marcador {{negocio.x}} não existe`
- [x] [CF-21] Marcador permitido renderiza o valor atual de `negocio.js` — Testes: resolvido em qualquer nível do `data`, sem alterar o JSON original
- [x] [CF-16] Migrar Diagnóstico — idem
- [x] [CF-17] Migrar Privacidade, Obrigado e 404 — idem (Obrigado e 404 continuam fora do sitemap/robots)
- [x] [CF-18] Migrar Home para JSON com o layout do template — Testes: abre com `ModuloStage` (H1, CTA `hero`, link secundário
  "Ver como funciona"); `SecaoMural` (6 frases), `ModuloTextoImagem` (3 passos + link "Entender o método"), `SecaoArtigosDestaque`
  (3 artigos), `SecaoFaq` (5), `SecaoCtaFinal`; `seo.jsonld: ["organizacao"]` (nome desconhecido = erro); `<head>` igual ao golden.
  Conferido no desktop e no celular (375 px, sem rolagem horizontal)
- [x] [CI-08] Rotas e SSG — Testes: `npm run build` gera as mesmas rotas, `sitemap.xml` e `robots.txt` iguais aos atuais

### Fase 4 — Documentação e entrega
- [x] [CF-19] Stories (uma por variação) + `ComoUsar.mdx` + seção no `/guia-de-componentes` para os 5 componentes novos; README com "como criar uma página por JSON" e `THIRD_PARTY_NOTICES.md` — Testes: `build-storybook` OK; teste do guia lista os módulos novos
- [x] [CF-20] Gate final — `npm run lint`, `npm run test:unit`, `npm run test:unit:coverage` (cobertura antes/depois), `npm run build`, `npm run build-storybook`

## Fora do escopo
Migração para Nuxt, i18n, Pinia, nuxt-booster em si, módulos de vídeo, blog/artigos/pilares/Raio-X em JSON,
qualquer mudança de layout visível.

## Notas de implementação
- **Prettier:** `htmlWhitespaceSensitivity: strict` (o modo padrão mudava espaço em branco do HTML renderizado) e `main.css` fora do Prettier (estilo compacto de uma regra por linha, testes leem o CSS). Stylelint sem as regras puramente estéticas.
- **Golden:** atualizado uma única vez, de propósito, no CF-05 (`<img>` → `<picture>` com `<source>` AVIF/WebP). A partir daqui a migração para JSON não pode mudar o snapshot.
- **Achado pré-existente, fora do escopo:** o JSON-LD da Home diz "estúdios de tatuagem de tatuagem" (`src/lib/seo.js`).

## Decisão da Fase 2 (11/12/2026): módulos de seção
- Cada seção atual das 7 telas vira um **módulo de seção** registrado em `lib/paginas.js`, com campos de texto
  no JSON (título, lead, itens, CTA, foto) e HTML **idêntico ao golden** (incluindo `v-reveal`, classes e estilos inline atuais).
- Valores de `src/data/negocio.js` entram por marcadores `{{negocio.campo}}`, resolvidos de uma lista permitida
  (marcador desconhecido = erro de validação). Links internos continuam `RouterLink`.
- **Markdown** (`markdown-it`, `html: false`) fica só nos módulos genéricos vindos do template
  (`ModuloStage`, `ModuloTextoCompleto`, `ModuloTextoImagem`, `ModuloImagem`), para páginas novas.
- Testes novos desta decisão: marcador `{{negocio.x}}` inexistente quebra a validação (CI-09); marcador válido
  renderiza o valor atual de `negocio.js` (CF-21).
- **CI-04:** validators compartilhados em `src/lib/modulos.js` (`textoPreenchido`, `imagemValida`). Título vazio
  passando mesmo assim (produção não bloqueia por validator) omite o heading e o `aria-labelledby`, mas mantém o conteúdo.
- **CF-10:** `lib/paginas.js` é JS puro (só schemas, sem importar `.vue`) para o plugin do Vite rodar no Node;
  o mapa nome → componente fica no `PaginaModular.vue`. JSON no formato `{ seo, components: [{ component, data }] }`.
  `HeroEscuro` usa slots, então entra no registro pelos módulos de seção (CF-14 a CF-18), não como wrapper direto.
- **CF-11:** o mapa nome → componente ficou em `src/components/paginaModularComponentes.js` (imports estáticos, para o
  vite-ssg pré-renderizar o HTML completo), e um teste garante que ele e o registro de `lib/paginas.js` têm os mesmos nomes.
  `PaginaModular` renderiza sem wrapper. O `seo` do JSON aceita `titulo`, `descricao`, `caminho`, `noindex` e `tipo`;
  o JSON-LD (Home) fica para a CF-18, por nome de schema permitido, já que o JSON não executa funções.
- **CI-05:** erros de conteúdo são `ErroPagina` (mensagem `arquivo › components[i] › …`). Sem `component` a mensagem é
  `component ausente`; nomes herdados de `Object` (ex.: `toString`) não contam como módulo (`Object.hasOwn`).
- **CI-06:** cada campo é checado pelo tipo declarado (`numero` só finito, `objeto`/`imagem` não aceitam lista nem null).
  `null` conta como ausente. Texto obrigatório só com espaços dá `campo vazio`; imagem reusa `imagemValida` (`src` + `alt` ou
  `decorativa: true`). `data` ausente vira `{}` e acusa o primeiro obrigatório. Campos extras no `data` não são acusados (ainda).
- **CI-07:** erros de nível de página saem como `arquivo › seo ausente`, `seo deve ser objeto`, `components ausente | deve ser lista | vazio`
  e `a página deve ser um objeto`; item de `components` que não é objeto dá `components[i] › deve ser objeto`.
- **CF-12:** `scripts/paginas.js` (`validarPaginas`, `pluginPaginas`, `DIR_PAGINAS`) lê os `*.json` da pasta (sem subpastas), acusa
  sintaxe (`arquivo › JSON inválido (…)`), conteúdo (`validarPagina`) e foto citada em qualquer campo que não existe em
  `public/` (`components[i] › imagem.src: /fotos/x.jpg não existe em public/`, completa o CI-03 para JSON). O plugin
  `mnp-paginas` roda em `buildStart` (dev, build e Vitest) e, no dev, revalida o JSON salvo e mostra o erro no overlay.
  Pasta inexistente = 0 páginas (até a CF-14). Conferido à mão: `npm run build` sai 1 com JSON inválido e 0 sem ele.
- **CF-14:** módulos de seção ficam em `src/components/secoes/` (têm regra de negócio, fora do kit `base/`); o teste do
  registro passou a aceitar `Secao*` em `secoes/`. Views migradas usam `pagina('<nome>')` de `src/content/paginas/index.js`
  (`import.meta.glob` eager + `validarPagina`). `tests/paginasReais.spec.js` lista as telas migradas e confere JSON válido +
  render pelo `PaginaModular`. A trajetória do Guto passou para o `sobre.json` (`trajetoria: []`) e `src/data/guto.js` foi removido.
- **Achado pré-existente, fora do escopo:** o texto da Sobre tem maiúsculas no meio da frase ("nasceu Para tatuadores… uma Agenda
  cheia"), mantido igual por causa do golden.
- **CF-15:** Método virou `SecaoMetodoTopo` (rótulo, H1, lead, foto, subtítulo, passos) + `SecaoJornada` (título,
  etapas `{ nome, texto }`, CTA). A numeração `01 →` continua calculada no componente, não no JSON.
- **CI-09/CF-21:** `validarPagina` resolve `{{negocio.campo}}` (espaços opcionais) em todo texto do `data`, inclusive dentro de
  listas e objetos; lista permitida em `MARCADORES_NEGOCIO` (`nome`, `instagramHandle`, `prazoRaioX`, `prazoDiagnostico`).
  Outras chaves `{{ ... }}` ficam como texto. O `seo` não passa pelos marcadores.
- **CF-16:** Diagnóstico virou `SecaoDiagnosticoTopo` (HeroEscuro com H1 `titulo` + `destaque` amarelo, CTA, foto), `SecaoComparar`
  (`frase` + `fraseDestaque`, `colunas: [{ rotulo, titulo, simbolo, itens, destaque? }]`), `SecaoListaSimples`, `SecaoTextoEscuro`,
  `SecaoFaq` (`perguntas: [{ pergunta, resposta }]`) e `SecaoCtaFinal` (`destaque` e `cta.texto` opcionais). `SecaoFaq` e
  `SecaoCtaFinal` já têm o HTML do FAQ e do CTA final da Home, para reúso na CF-18. Prazos vêm por `{{negocio.prazoRaioX}}` e
  `{{negocio.prazoDiagnostico}}`. Armadilhas do golden: `:class` que resolve vazio grava `class=""` (usar `v-bind` de objeto);
  comentário HTML no template aparece no HTML de dev/teste; espaço entre `<template v-if>` e `<span>` é descartado.
  `FOTO_HERO.diagnostico`/`FOTO_FUNDO.diagnostico` em `src/data/fotos.js` ficaram sem uso (a limpar com o resto na CF-20), assim como `FOTO_HERO.metodo`, sem uso desde a CF-15.
- **CF-17:** Privacidade, Obrigado e 404 usam um só módulo, `SecaoLeitura` (`titulo` + opcionais `lead`, `blocos: [{ titulo, texto }]`,
  `lista: { ordenada?, itens: [{ texto, para? }] }` com `para` virando `RouterLink`, `botao: { texto, para, variante? }`). Ele é
  escrito com função de render, não template: `v-if` falso deixa `<!--v-if-->` no HTML (golden e pré-render), e na função
  de render a parte ausente só não entra nos filhos. O `seo.noindex` do JSON mantém Obrigado e 404 com `noindex, nofollow`;
  sitemap e robots continuam excluindo essas rotas pela lista `fora` do `vite.config.js`. Conferido no `npm run build`.
- **CF-18:** a pilha de polaroides e a palavra "NA PELE" saíram (o Stage ocupa o hero; `PilhaPolaroid` e `TracoMarca` seguem no kit).
  `ModuloStage` e `ModuloTextoImagem` ganharam `link: { texto, para }` (botão secundário interno, o `link` do TextImage do template),
  com teste, story e `ComoUsar.mdx`. Sobre fundo escuro o secundário precisava de `.modulo-stage .btn--secundario` claro (achado no
  navegador; testado lendo o CSS). JSON-LD por nome em `seo.jsonld`, lista em `SCHEMAS_JSONLD`, montado no `PaginaModular`.
  Os artigos em destaque vêm de `content/index.js`; o JSON só diz título, link e quantidade.
- **Ajuste da Home (pedido do usuário):** headline em duas linhas no desktop alargando a coluna (`.modulo-stage h1/h2` de 20ch para
  30ch, sem reduzir a fonte) e "clientes certos." destacado como no hero antigo: `ModuloStage` ganhou `destaque` (span `.traco`
  amarelo + `TracoMarca`). Conferido: 2 linhas a 1024, 1280 e 1440 px; no celular (375 px) são 3 linhas, sem rolagem horizontal.
- **CI-08:** `main` construída num worktree e comparada com a branch: as 21 rotas geradas, o `sitemap.xml` e o `robots.txt` são
  idênticos (`diff` sem diferença). Conferência manual, não automatizada.
- **CF-19:** `/guia-de-componentes` mostra os 5 componentes novos renderizados (`tests/guiaComponentes.spec.js`); README com
  "como criar ou editar uma página por JSON"; `THIRD_PARTY_NOTICES.md` com a licença MIT do template.
- **CF-20:** removidos `SecaoSobre`, `SecaoMetodoTopo`, `SecaoDiagnosticoTopo`, `SecaoListaSimples` e as fotos sem uso em
  `data/fotos.js`. Cobertura passa a ignorar `*.stories.js`. Gate final: lint 0 erros (3 avisos antigos em `blog.js` e
  `raioxForm.js`), 437 testes, cobertura 97,77% (main) → 98,71%, `build` e `build-storybook` OK.
- **Sobre removida (pedido do usuário, 11/12/2026):** o site não deve expor que a agência é de uma pessoa só. Saíram a rota,
  `SobreView`, `sobre.json`, o item "Sobre" do menu, `/sobre` do sitemap e o link "Conhecer o Guto" do `AuthorBox`. `/sobre`
  cai na 404 (`noindex`). Testes atualizados por essa decisão (menu com 3 itens, sem rota, sem link para `/sobre`); golden
  e a11y passam a cobrir 6 telas. Seguem citando o Guto: assinatura e `AuthorBox` dos artigos, JSON-LD `author` dos
  artigos e o passo "Envie a mensagem abaixo para o Guto" do Raio-X: o usuário decidiu mantê-las como estão.
