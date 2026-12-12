# Spec: Instalar o Google Tag Manager
Data: 11/12/2026
Branch: `feat/google-tag-manager`

## Contexto
O site carrega hoje GA4 (`VITE_GA4_ID`) e Meta Pixel (`VITE_META_PIXEL_ID`) direto no código
(`src/lib/tracking.js`), só após o aceite no banner de cookies. O contêiner GTM `GTM-N5MCNSMK`
passa a centralizar todas as tags; GA4 e Pixel serão configurados dentro do GTM.

O snippet recebido misturava `gtm.js` com `gtag('js')` (formato do GA4), o que não dispara o contêiner.
Instalamos o padrão oficial do GTM.

## Fluxo do usuário
1. Visitante abre o site: nenhum script de terceiros carrega; `track()` segue enfileirando eventos no `dataLayer`.
2. Banner de cookies: ao **aceitar**, `carregarTerceiros` injeta o GTM (uma única vez).
3. O GTM lê a fila do `dataLayer` (inclusive o `page_view` já enviado) e dispara as tags do contêiner.
4. Se **recusar** (ou não responder), o GTM não carrega.
5. Em visitas seguintes com consentimento salvo como `aceito`, o GTM carrega no mount.
6. Sem `VITE_GTM_ID` configurado, nada carrega (dev local, builds sem a variável).

## Decisões de design (entrevista)
| Tema | Decisão |
|---|---|
| Formato | Padrão oficial do GTM: `dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'})` + `gtm.js?id=<ID>` |
| Consentimento | GTM só carrega com consentimento `aceito` (mesma regra atual, LGPD) |
| GA4 e Pixel | **Removidos do código** (`ga4Id`, `pixelId`, `VITE_GA4_ID`, `VITE_META_PIXEL_ID`); passam a viver dentro do GTM |
| ID | Variável `VITE_GTM_ID` (valor `GTM-N5MCNSMK` em `vars` do GitHub Actions). Sem variável, nada carrega. Validar formato `GTM-XXXXXXX` |
| Noscript | **Incluído** (padrão do Google), emitido no HTML estático só quando `VITE_GTM_ID` existe. Decisão consciente: carrega sem consentimento para quem tem JS desligado. Registrado na Privacidade |
| Fila pré-consentimento | Mantida: o GTM processa o `dataLayer` existente ao carregar |
| Privacidade | Adicionar seção de cookies/GTM em `src/content/paginas/privacidade.json` |
| Docs | Criar `.env.example` com `VITE_GTM_ID`; trocar vars no `.github/workflows/deploy.yml`; README |

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Carregar GTM com consentimento — Testes: `carregarTerceiros({gtmId:'GTM-N5MCNSMK', consentimento:'aceito', doc})` retorna `['gtm']`, injeta `script[data-mnp="gtm"]` async com `src=https://www.googletagmanager.com/gtm.js?id=GTM-N5MCNSMK` e init com `gtm.start` + `event:'gtm.js'` no `dataLayer`
- [x] [CF-02] Fila preservada — Testes: eventos já no `dataLayer` (via `track`) continuam lá após carregar o GTM; `gtm.js` é adicionado sem apagar a fila
- [x] [CF-03] Não duplica — Testes: chamadas repetidas deixam um único script `gtm`
- [x] [CF-04] Noscript no HTML — Testes: função/plugin de transformação do HTML (`gtmNoscript(id)`) devolve `<noscript><iframe src=".../ns.html?id=GTM-N5MCNSMK" ...>`; com ID vazio devolve vazio
- [x] [CF-05] Remoção de GA4/Pixel — Testes: `carregarTerceiros` não aceita mais `ga4Id`/`pixelId` (ignora-os, nenhum script `ga4`/`pixel`); `App.vue` lê só `VITE_GTM_ID`; testes antigos de GA4/Pixel em `tests/tracking.spec.js` substituídos pelos de GTM
- [x] [CF-06] Privacidade/config — Testes: `privacidade.json` menciona GTM/cookies e valida no schema de páginas; `.env.example` e `deploy.yml` referenciam `VITE_GTM_ID` e não mais GA4/Pixel
- [x] [CI-01] Consentimento recusado ou ausente — Testes: `recusado` e `null` retornam `[]` e não injetam script
- [x] [CI-02] Sem ID — Testes: `gtmId` vazio/undefined não carrega, mesmo com `aceito`
- [x] [CI-03] ID inválido — Testes: `'<script>'`, `'GTM-'`, `'abc'`, espaços → não carrega (evita injeção no src/noscript)
- [x] [CI-04] Sem `doc`/`window` (SSG) — Testes: `carregarTerceiros` sem `doc` retorna `[]` sem erro
- [x] [CI-05] Noscript com ID inválido — Testes: `gtmNoscript('x')` devolve vazio

## Fora do escopo
- Configurar tags/gatilhos dentro do painel do GTM (GA4, Pixel, conversões): feito por você no GTM.
- Consent Mode v2 dentro do GTM.

## Revisão (11/12/2026): GTM carrega sempre
Decisão do negócio: o GTM (e, dentro dele, Meta e Analytics) carrega em todas as páginas, com ou sem aceite no banner.
- [x] [CF-07] `carregarTerceiros` não depende mais de consentimento; `App.vue` carrega no mount
- [x] [CF-08] Privacidade passa a dizer que a medição ocorre mesmo se o aviso for recusado
- [x] [CF-09] Salvaguarda: a faixa de faturamento do Raio-X só entra no evento `enviar_raio_x` com aceite (promessa CI-14 mantida)
- Pendente de decisão: o texto do banner ainda diz "Você pode recusar sem perder nada", o que deixou de ser exato.
