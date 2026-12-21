# Spec: UI redesenhada pelo Claude Design
Data: 2026-12-11

## Contexto
O Guto passou o repositório no Claude Design e recebeu uma UI nova (pasta
`Identidade visual/Redesign Marketing na Pele UI design/`). O site no ar usa um visual "limpo e claro".
O redesenho é mais editorial: hero escuro com grão e palavra em contorno, fotos reais (tatuagem, estúdio, Guto),
tipografia condensada, rótulos em mono, carrossel de frases de dor, botões com sombra deslocada.
O objetivo é trocar só a camada visual, sem perder comportamento, SEO, acessibilidade e conversão do site atual.

## Fluxo do usuário
Igual ao atual: visitante lê Home/Blog/Artigo, vai ao Raio-X, preenche o form, envia pelo WhatsApp.
Muda o que ele vê (layout, cores, tipografia, fotos, animações), não o caminho.

## Decisões de design (entrevista)
- Escopo: **todas as telas**. As que não estão no design (Privacidade, Obrigado, 404, Pilar, Guia) herdam tokens e componentes.
- Fontes: **Google Fonts, como no design** (Archivo com eixo de largura, Bricolage Grotesque, Instrument Sans, JetBrains Mono).
  Consequência assumida: a Privacidade passa a dizer que a fonte é carregada do Google (o IP do visitante chega a eles).
  Se o Google Fonts falhar, entram as fontes do sistema (`display=swap`), sem quebrar o layout.
- Fotos: copiar **só as usadas** (banco Pexels, seção "dor" e foto do Guto) para `public/fotos/`, todas com `alt`.
  Guto confirmou a foto dele no repositório público ao aprovar a cópia.
- Animações: **mantidas com acessibilidade**: revelar ao rolar, risco desenhado no título, carrossel de dores, selo girando.
  `prefers-reduced-motion` desliga todas. Conteúdo visível sem JavaScript. Carrossel pausa em hover e foco e tem botões de teclado.
- Textos: **manter os atuais onde divergirem do design** (título "Sua agenda cheia e previsível, com os clientes certos", Diagnóstico como já está no ar). Do design vêm layout, rótulos de seção, FAQ novo da Home e do Raio-X só se o texto
  não prometer nada que o site atual não promete (revisar um a um).
- Rotas reais do Vue Router continuam (o design usa hash). Nada de `#/`.
- Entrega: **sem commit, sem PR e sem push até o Guto mandar.** Trabalho na branch local `feat/ui-redesign-claude-design`
  com mudanças no disco; a spec é marcada `[x]` conforme as fatias passam.
- Sem sub-branch de componentização (exigiria commits locais não autorizados): componentes novos nascem em
  `src/components/base/` com teste e entrada no Guia de componentes.

## Componentes
- Reutilizados: BaseButton, CtaButton, BaseDetails (FAQ), BaseAlert, Breadcrumb, TocSticky, ConsentBanner, SkipLink, AuthorBox, ArticleCard, RaioXForm (lógica intacta).
- Novos em `base/` (com teste e Guia): `HeroEscuro`, `PilhaPolaroid`, `CarrosselDores`, `BannerCta`, `PassosNumerados`, `FotoArtigo` (imagem com proporção fixa, `alt`, lazy).
- Composable/diretiva: `useReveal` / `v-reveal`.

## Tarefas (fatiadas em TDD)
- [x] [CF-20] Tokens e fontes — Testes: `index.html` carrega Archivo, Bricolage, Instrument Sans e JetBrains Mono com `display=swap` e preconnect; `main.css` define as cores do design (#F2EFE8, #FBFAF7, #141414, #5C584F, #0736F5, #F7C407); sem `@fontsource` no CSS.
- [x] [CF-21] Movimento acessível — Testes: `v-reveal` marca o elemento e dispara animação ao entrar na tela; com `prefers-reduced-motion` não anima e o elemento fica visível; sem `IntersectionObserver` o conteúdo continua visível.
- [x] [CF-22] Cabeçalho e rodapé — Testes: menu "Principal" mantém Blog, Método, Diagnóstico, Sobre nessa ordem; CTA "Pedir Raio-X" leva a /raio-x; rodapé mantém navs "Temas do blog" e "Rodapé" e a palavra grande é `aria-hidden`.
- [x] [CF-23] Fotos e mapa slug→foto — Testes: cada um dos 7 artigos tem foto existente em `public/fotos/`; toda foto usada tem texto alternativo; nenhum arquivo referenciado falta.
- [x] [CF-24] Componentes novos — Testes por componente: `HeroEscuro` (H1 único, palavra de fundo `aria-hidden`), `PilhaPolaroid` (3 imagens com alt, legenda), `CarrosselDores` (6 frases, botões de teclado, pausa em hover/foco, frase ativa com `aria-current`), `BannerCta` (CTA vai ao Raio-X), `PassosNumerados` (lista ordenada com 01, 02…), `FotoArtigo` (width/height, loading lazy, alt).
- [x] [CF-25] Home — Testes: 1 H1; hero com pilha de fotos e CTA ao Raio-X; seção "Você já pensou isso?" com 6 frases; 3 passos; 3 artigos em destaque; bloco do Guto com foto; FAQ; CTA final; sem depoimentos/cases.
- [x] [CF-26] Blog e Pilar — Testes: H1 "Blog"; chips "Filtrar por tema" com `aria-current` no ativo; 1 artigo em destaque + restantes em cards com foto; CTA de fim; Pilar sem artigo continua 404.
- [x] [CF-27] Artigo — Testes: hero escuro com breadcrumb, H1, autor e data; "Resumo em 30 segundos"; TOC com seção ativa; corpo com h2/h3/listas/FAQ em `<details>`; CTA do meio e CTA final com `?de=<slug>`; caixa do autor com foto; "Continue lendo" com 3 cards.
- [x] [CF-28] Raio-X — Testes: hero com CTA âncora para `#form-raiox`; form mantém todos os campos, ordem de foco e mensagem do WhatsApp (testes atuais passam sem mudar expectativa); indicador "01 Preencha / 02 Envie / 03 Receba"; coluna "O que você recebe"; FAQ.
- [x] [CF-29] Método — Testes: H1 "Agenda por Evidência"; 4 passos numerados; jornada de 6 etapas; CTA ao Raio-X.
- [x] [CF-30] Diagnóstico (texto atual) — Testes: o texto atual do site se mantém (já cita prazo e 5 a 8 perfis); sem preço; "valor informado na devolutiva do Raio-X" continua; CTA ao Raio-X.
- [x] [CF-31] Sobre — Testes: H1 "Guto Oliveira"; foto com alt; só nome e papel (sem trajetória inventada); CTA ao Raio-X.
- [x] [CF-32] Telas herdeiras — Testes: Privacidade passa a citar o Google Fonts; Obrigado (noindex), 404 e Guia usam os tokens novos e passam no axe.
- [x] [CI-15] Contraste — Testes: todo par texto/fundo do design (#5C584F em #F2EFE8, #CFCAC0 e #B9B4A9 em #141414, #0736F5 em #F2EFE8, preto em #F7C407, branco em #0736F5) tem razão ≥ 4,5:1; os que não tiverem são ajustados.
- [x] [CI-16] Sem JavaScript e movimento reduzido — Testes: HTML pré-renderizado (vite-ssg) mostra todo o conteúdo; com `prefers-reduced-motion` o carrossel não troca sozinho.
- [x] [CI-17] Imagem que falha — Testes: `FotoArtigo` mantém a proporção e o `alt` quando o arquivo não carrega; nenhuma imagem sem `alt` (decorativas com `alt=""` e `aria-hidden`).
- [x] [CI-18] Regressão — Testes: os 175 testes atuais seguem verdes (só mudam seletores de classe quando o markup mudou, com justificativa); axe com 0 violações nas rotas; `npm run build` gera as 21 páginas.
- [x] [CI-19] Visual — Conferência no navegador (localhost:4201) a 375, 768 e 1280 px: sem rolagem horizontal, 1 H1 por tela, fotos carregam.
