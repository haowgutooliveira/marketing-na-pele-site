# Spec: autocomplete de "Cidade e estado" com Google Maps (Places API New)
Data: 2026-12-12
Branch: `feat/google-maps-cidade-autocomplete`
Status: APROVADO em 2026-12-12

## Contexto
No formulário `/raio-x` o campo "Cidade e estado" é texto livre (`sp`, `São Paulo/SP`, `sao paulo - sp`...). Isso suja a base de leads e impede usar a localização com precisão nos ads (CAPI da Meta espera `ct`/`st` consistentes). Queremos um autocomplete do Google que force uma cidade válida e guarde dados estruturados.

## Fluxo do usuário
1. Digita 3+ letras no campo. Após 300 ms sem digitar, o site consulta a Places API (New).
2. Aparece lista (cidades do Brasil: "Santos, SP, Brasil"). Navega com setas/mouse/toque, Enter ou clique escolhe.
3. Ao escolher, o site busca os detalhes do lugar (mesma sessão) e guarda cidade, UF, `place_id`, latitude e longitude. O campo mostra "Santos - SP" com botão × para limpar.
4. Se editar o texto depois de escolher, a seleção é descartada (precisa escolher de novo).
5. Enviar sem escolher da lista: erro "Escolha a sua cidade na lista." (foco no campo).
6. Se o Google falhar/sem chave: o campo vira texto livre, o lead é salvo com `cidade_verificada = false`.

## Decisões de design (entrevista)
| Tema | Decisão |
|---|---|
| Obrigatoriedade | Só valor da lista. Exceção: fallback abaixo |
| Fallback | Google fora, cota estourada, chave ausente: texto livre, `cidade_verificada=false`, sem `place_id`/coordenadas. Não perde o lead |
| Dados guardados | `cidade` (texto "Cidade - UF", já existente), `cidade_nome`, `uf`, `place_id`, `latitude`, `longitude`, `cidade_verificada` |
| Integração | Places API (New) via `fetch`, sem SDK: `POST places.googleapis.com/v1/places:autocomplete` (`includedPrimaryTypes: ["locality"]` ou `(cities)`, `includedRegionCodes: ["br"]`, `languageCode: "pt-BR"`, `sessionToken`) e `GET /v1/places/{id}` com `X-Goog-FieldMask: id,displayName,addressComponents,location` |
| Custo | Mínimo 3 letras, debounce 300 ms, cancela/ignora resposta antiga (AbortController + contador), 1 `sessionToken` por digitação até a escolha |
| Consentimento | Funciona sempre (como o GTM). Atualizar `src/content/paginas/privacidade.json` citando Google Maps/Places |
| CAPI | **Fora do escopo.** Só captura e guarda. Normalização `ct`/`st` e envio ficam para outra feature |
| Chave | `VITE_GOOGLE_MAPS_KEY` pública, restrita por domínio (HTTP referrer) e por API no Google Cloud. Em `.env.example` e vars do GitHub Actions. Nunca no repositório. Usuário cria a chave depois; dev e testes usam fetch mockado |
| UI | Sub-branch local `feat/google-maps-cidade-autocomplete--componente-autocomplete`: `base/BaseAutocomplete.vue` genérico (ARIA combobox/listbox, teclado, estados) + `CidadeAutocomplete.vue` da feature compondo-o. Teste + story + `ComoUsar.mdx`. Merge local, sem push/PR |
| Estados | Carregando ("Buscando..."), sem resultados, erro/offline, selo "Powered by Google", botão × limpar, `aria-live` com nº de resultados |
| Banco | Migration `0003_leads_cidade_google.sql`: novas colunas nullable (leads antigos) + checks (`uf ~ '^[A-Z]{2}$'`, lat -90..90, lon -180..180) + `grant insert` por coluna ampliado. Só aplicada com `apply_migration` após confirmação explícita sua e testes verdes |

## Tarefas (fatiadas em TDD)

### Sub-branch do componente genérico
- [x] [CK-01] `BaseAutocomplete` renderiza combobox acessível — Testes: `role=combobox`, `aria-expanded`, `aria-controls`, `aria-autocomplete=list`; lista `role=listbox` com `role=option`
- [x] [CK-02] Teclado — Testes: ↓/↑ movem `aria-activedescendant`; Enter escolhe e emite `selecionar`; Esc fecha; Tab fecha sem escolher
- [x] [CK-03] Mouse/toque — Testes: clique na opção emite `selecionar`; `mousedown` não tira o foco do campo antes do clique
- [x] [CK-04] Estados — Testes: `carregando`, `vazio` ("sem resultados"), `erro` renderizam mensagem com `role=status`; `aria-live` anuncia "N resultados"
- [x] [CK-05] Botão limpar e selo — Testes: × só aparece com valor, emite `limpar`, devolve o foco; slot/prop do selo "Powered by Google"
- [x] [CK-06] Story + `ComoUsar.mdx` + migração 1:1 (nada a migrar hoje) — Testes: `build-storybook` OK, `tests/guiaComponentes.spec.js` cobre o novo componente, `axe` sem violações

### Camada Google (lib pura)
- [ ] [CF-01] `configPlaces(env)` — Testes: retorna `{ key }` com `VITE_GOOGLE_MAPS_KEY`; sem chave devolve `null`
- [ ] [CF-02] `buscarCidades(texto, {key, sessionToken, fetch, signal})` — Testes: POST na URL certa, headers `X-Goog-Api-Key` e `Content-Type`, body com `input`, região `br`, `languageCode pt-BR`, tipo cidade, `sessionToken`; mapeia para `[{placeId, texto, principal, secundario}]`
- [ ] [CF-03] `detalhesCidade(placeId, {...})` — Testes: GET com `X-Goog-FieldMask`, mesma `sessionToken`; extrai `cidade_nome`, `uf` (`administrativeArea` short code, 2 letras maiúsculas), latitude, longitude; formata `cidade` "Santos - SP"
- [ ] [CF-04] Debounce + descarte de resposta antiga — Testes (fake timers): 3 teclas rápidas = 1 chamada; resposta lenta da busca 1 não sobrescreve a busca 2; menos de 3 letras não chama
- [ ] [CF-05] `sessionToken` — Testes: um token por sessão de digitação, renovado após escolher

### Integração e dados
- [ ] [CF-06] `CidadeAutocomplete` no `RaioXForm` — Testes: digitar, escolher e enviar grava `cidade`, `cidade_nome`, `uf`, `place_id`, `latitude`, `longitude`, `cidade_verificada=true` no payload do Supabase
- [ ] [CF-07] Validação — Testes: `validar` com lista ativa e sem seleção devolve `erros.cidade = "Escolha a sua cidade na lista."`; selecionada passa
- [ ] [CF-08] `montarPayload` — Testes: inclui os novos campos; sem seleção (fallback) vai `cidade_verificada=false` e `place_id/latitude/longitude` nulos
- [ ] [CF-09] Migration `0003` — Testes: SQL contém colunas, checks, e `grant insert (...)` com os novos campos; `revoke` mantido
- [ ] [CF-10] Privacidade e config — Testes: `privacidade.json` cita Google Maps e valida no schema; `.env.example` e `deploy.yml` têm `VITE_GOOGLE_MAPS_KEY`; README com passo a passo da chave

### Caminhos infelizes
- [ ] [CI-01] Enviar sem escolher da lista (com API ativa) — erro, foco no campo, nada é salvo
- [ ] [CI-02] Editar o texto após escolher — seleção descartada, volta a exigir escolha
- [ ] [CI-03] API do Google 4xx/5xx/rede/cota — mostra "Busca indisponível", campo vira texto livre, envio permitido com `cidade_verificada=false`
- [ ] [CI-04] Chave ausente (dev) — nenhum fetch ao Google, texto livre, `cidade_verificada=false`
- [ ] [CI-05] Falha só no `detalhesCidade` após escolher — cai para texto livre com o texto escolhido, não verificado
- [ ] [CI-06] Zero resultados — mensagem "Nenhuma cidade encontrada", sem erro
- [ ] [CI-07] Duas buscas simultâneas / digitação rápida — só a última resposta é exibida; a anterior é abortada
- [ ] [CI-08] Colar texto grande ou caracteres estranhos — limitado a 120 caracteres, sem chamar a API para texto vazio/espaços
- [ ] [CI-09] Nome da cidade em outro país ou resultado sem `uf` — descartado da lista (só BR com UF de 2 letras)

## Riscos e pendências
- O usuário precisa criar a chave no Google Cloud (Places API (New) ativa, restrição por referrer e por API, orçamento/alerta de cota) antes de ir para produção. Sem ela o site opera em fallback.
- Termos do Google: exibir "Powered by Google" e não armazenar coordenadas além do permitido; `place_id` pode ser armazenado indefinidamente. Confirmar na revisão dos termos antes de guardar lat/lng (decisão do usuário: guardar).
- Leads já existentes ficam com colunas novas nulas.
