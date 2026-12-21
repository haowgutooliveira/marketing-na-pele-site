# Spec: site Marketing na Pele (Vue 3 + GitHub Pages)
Data: 11/12/2026 · Branch: `feat/site-vue-github-pages` · Plano de origem: `docs/ux/plano-ux-ui-marketing-na-pele.md`

## Contexto
Converter tatuadores, body piercers e estúdios em leads do **Raio-X** (porta de entrada gratuita), que leva ao Diagnóstico e ao projeto. Site institucional + blog (SEO/Google Ads) + landing do Raio-X. A conversão é o clique em "Enviar pelo WhatsApp" com a mensagem montada pelo site. Sem back-end.

## Decisões da entrevista
| Tema | Decisão |
|---|---|
| Repositório | `haowgutooliveira/marketing-na-pele-site`, **público**, GitHub Pages via Actions. Não sobe estratégia interna (dossiê, plano de conteúdo, `benchmark.md`, oferta e preços) |
| Stack | Mesma do Batalha no Rancho: Vue 3 + Vite + Vue Router + **vite-ssg**, Vitest + Vue Test Utils + jsdom, `markdown-it`, `@unhead/vue`. `base` por `VITE_BASE`, padrão `/marketing-na-pele-site/` |
| Conversão | WhatsApp com mensagem montada. Número em `src/data/negocio.js` (1 linha). **Sem número configurado**, o botão vira "Copiar mensagem" + link do direct @mktnapele |
| Visual | **Limpo e claro, agência premium.** Fundo creme `#FFFFFA`, texto `#111`, azul `#0736F5` como cor de ação e de link, magenta `#C3086D` e amarelo `#F7C407` só como acento. Amarelo só com texto preto. Fontes embutidas via `@fontsource` (sem CDN). Logo e ícone do `Identidade visual/Logotipo` |
| Blog | 7 artigos convertidos de HTML para Markdown com frontmatter (`titulo`, `resumo`, `emTrintaSegundos`, `pilar`, `data`, `slug`, `leitura`), **sem alterar o texto**. Marcadores `<!-- IMAGEM -->` não renderizam |
| Pilares | 6 do plano. Pilar sem artigo não gera rota, não entra no menu nem no sitemap |
| Rastreio | Eventos do plano em `dataLayer`. GA4/Pixel só carregam com ID em variável **e** consentimento. Banner com "Recusar" igual a "Aceitar" |
| Privacidade | Nada de dado pessoal em URL. Texto de privacidade básico, a revisar antes do anúncio |
| Kit | `src/components/base/` com teste cada; página `/guia-de-componentes` (noindex) no lugar do Storybook |

## Rotas
`/` Home · `/raio-x` Landing (cabeçalho reduzido, `?p=` não usado nesta versão) · `/obrigado` (noindex) · `/diagnostico` · `/metodo` · `/sobre` · `/blog` · `/blog/pilar/:pilar` · `/blog/:slug` · `/privacidade` · `/guia-de-componentes` (noindex) · 404. `/casos` só entra no menu com cases publicáveis.

## Pendências que não travam (ficam marcadas no conteúdo)
Número do WhatsApp; domínio próprio; valor do Diagnóstico (a página diz "informado na devolutiva do Raio-X"); foto e história do Guto (texto-base a confirmar); IDs de GA4/Pixel; 27 imagens dos artigos; revisão jurídica da privacidade.

## Tarefas (fatias TDD: RED → GREEN → GATE → commit)
Infra
- [x] [IN-01] Scaffold Vue3+Vite+Router+vite-ssg+Vitest, `base` configurável, 404.html — Testes: `npm run test:unit` roda; build gera HTML por rota
- [x] [IN-02] Workflow de deploy no GitHub Pages — Testes: build de CI verde

Lógica pura
- [x] [CF-01] `negocio.js`: WhatsApp, @, prazo do Raio-X, pilares — Testes: valores oficiais e fallback sem número
- [x] [CF-02] `whatsapp.js`: monta a mensagem do Raio-X e a URL `wa.me` — Testes: todos os campos, acentos e `?` codificados, origem do artigo (`?de=`)
- [x] [CF-03] `raioxForm.js`: validação por campo, normaliza @, telefone com DDD — Testes: `seu.perfil` vira `@seu.perfil`; telefone de 10 ou 11 dígitos; erro identifica o campo
- [x] [CF-04] `tracking.js`: dataLayer + consentimento + carga de GA4/Pixel — Testes: evento entra no dataLayer; scripts só com ID e consentimento
- [x] [CF-05] Parser de blog (frontmatter + markdown) — Testes: metadados, tabela, ids de seção, tempo de leitura, FAQ extraído para JSON-LD
- [x] [CF-06] `pilares.js` e relacionados — Testes: 3 relacionados do mesmo pilar, sem repetir o próprio; pilar vazio não aparece

Kit base (cada um com teste)
- [x] [CF-07] `BaseButton`, `CtaButton` (texto por contexto), `SkipLink`, `BaseDetails` (FAQ), `BaseAlert` (`role=status`), `ConsentBanner`, `ArticleCard`, `AuthorBox`, `Breadcrumb`, `TocSticky` (seção ativa)

Telas
- [x] [CF-15] Campo de 3 a 8 perfis de referência no Raio-X (chips `<div>` removíveis, limite 8, mínimo 3, entra na mensagem) — Testes: adicionar/remover/limite/duplicado/inválido/foco/mensagem
- [x] [CF-08] `RaioXForm` (erro por campo, `aria-describedby`, sucesso com 3 passos, copiar mensagem) — Testes: fluxo completo gera a URL esperada; foco no primeiro campo com erro
- [x] [CF-09] Landing `/raio-x` — Testes: um só H1; link de pular conteúdo; cabeçalho reduzido
- [x] [CF-10] `/obrigado` com passos e "Copiar mensagem"
- [x] [CF-11] Home, Diagnóstico, Método, Sobre, Privacidade, guia de componentes
- [x] [CF-12] Blog: hub com filtro por pilar, página de pilar, artigo (breadcrumb, "Resumo em 30 segundos", índice, CTA meio e fim, FAQ, autor, relacionados) e os 7 posts — Testes: 7 posts listados; CTA no meio e no fim; nenhum link `#` morto
- [x] [CF-13] SEO: head por rota, JSON-LD (Article, BreadcrumbList, FAQPage, Organization), sitemap, robots, canonical absoluto
- [x] [CF-14] Auditoria de acessibilidade (axe) e peso da landing

Caminhos infelizes
- [x] [CI-01] Campo vazio ou inválido: erro na linha do campo, foco nele, mensagem diz como corrigir
- [x] [CI-02] @ digitado sem arroba, com URL do Instagram ou com espaços: normaliza ou explica
- [x] [CI-03] Telefone sem DDD ou com letras: bloqueia o envio e explica
- [x] [CI-04] Sem consentimento LGPD marcado: bloqueia e explica
- [x] [CI-05] Sem número de WhatsApp configurado: mostra "Copiar mensagem" e direct do @mktnapele
- [x] [CI-06] Clipboard indisponível: seleciona o texto para copiar manualmente
- [x] [CI-07] Slug de blog inexistente: 404 com links úteis
- [x] [CI-08] Pilar sem artigo: sem rota, sem menu, sem sitemap
- [x] [CI-09] Consentimento recusado ou ausente: nenhum script de terceiros carrega
- [x] [CI-10] Sem IDs de rastreio: eventos vão ao dataLayer e nada externo carrega
- [x] [CI-11] Sem cases, depoimentos ou foto do Guto: blocos não renderizam (sem espaço vazio)
- [x] [CI-12] Envio duplo rápido do formulário: gera uma só mensagem

## Critérios de aceite
- Todos os testes verdes; `npm run build` gera HTML pré-renderizado de todas as rotas.
- Um CTA primário por página; Raio-X alcançável em até 1 clique de qualquer página.
- Sem contraste abaixo de 4.5:1, sem armadilha de teclado, sem rolagem horizontal em 320 px.
- Nenhum arquivo de estratégia interna no repositório.
