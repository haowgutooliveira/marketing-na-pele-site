# Spec: salvar leads do Raio-X no Supabase
Data: 2026-12-12
Branch: `feat/supabase-leads-raio-x`

## Contexto
Hoje o formulário `/raio-x` só monta a mensagem e o visitante a envia por WhatsApp/direct. Nada é guardado. Queremos registrar cada lead no Supabase (plano gratuito) a partir do site estático no GitHub Pages, sem backend, com proteção contra spam, consentimento registrado e um ping agendado que evita a pausa do projeto por inatividade.

## Fluxo do usuário
1. Preenche o formulário e marca o consentimento (link para `/privacidade`, já existente).
2. Ao enviar, a validação atual roda. Passando, o site grava o lead no Supabase.
3. Gravou: segue para a tela de sucesso atual (WhatsApp ou copiar mensagem). Só abre o WhatsApp depois do INSERT confirmado.
4. Falhou: alerta de erro acessível, dados mantidos, botão "Tentar de novo" e link alternativo para o direct do Instagram (sem registro).
5. Telefone já cadastrado: mensagem amigável (ver CI-04), sem expor dados.

## Decisões de design (entrevista)
- **Fluxo:** só avança para o WhatsApp se salvar (bloqueante).
- **Falha:** erro + "Tentar de novo" + link alternativo para o direct.
- **Dados salvos:** todos os campos (nome, insta, tipo, estilo, cidade, referencias, faturamento, dor, telefone) + origem + consentimento + `consentido_em` + `politica_versao` + `created_at`.
- **Duplicados:** bloqueados por telefone (índice único em `telefone` normalizado, 10 ou 11 dígitos).
- **Anti-spam:** honeypot agora; Cloudflare Turnstile fica FORA desta feature (fatia futura, só se aparecer spam, exige Edge Function).
- **Privacidade:** trocar apenas a frase "O site não guarda esses dados..." (ajuste mínimo, decisão do usuário).
- **Supabase:** projeto "Marketing na Pele" já conectado pelo usuário via MCP. O MCP do Supabase passou a estar disponível após a aprovação do plano. O SQL fica versionado em `supabase/migrations/` e só é aplicado no projeto real (`apply_migration`) com confirmação explícita do usuário, depois dos testes verdes. Antes, rodar `get_advisors` para checar a RLS.
- **Status:** plano APROVADO em 2026-12-12.
- **Cliente:** `fetch` direto na REST do Supabase (`/rest/v1/leads`, `Prefer: return=minimal`), sem `@supabase/supabase-js`, para não pesar o bundle.
- **Chaves:** `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` como *vars* do GitHub Actions (a anon key é pública por desenho; a proteção é a RLS). Nunca a `service_role`.
- **Ping:** workflow agendado 2x/semana chamando a RPC `ping()` (retorna só `now()`), mais `workflow_dispatch` para teste manual.

## Premissas a confirmar na aprovação
1. **Sem config** (`VITE_SUPABASE_*` ausente, ex.: dev local ou build sem vars): o formulário mantém o comportamento atual (vai direto ao WhatsApp), sem tentar salvar.
2. **Telefone duplicado (CI-04):** mostra "Já recebemos um pedido com esse WhatsApp. Fale com a gente pelo WhatsApp/direct" com o botão do canal, sem reenviar o registro.
3. **Retenção:** a política cita guarda dos dados por 12 meses? (não incluída agora, pois a decisão foi só trocar a frase).
4. GitHub desativa workflows agendados após 60 dias sem atividade no repositório; o ping falha com exit code != 0 se a RPC não responder 200, para o GitHub avisar por e-mail.

## Banco (`supabase/migrations/0001_leads.sql`)
```sql
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(nome) between 2 and 120),
  insta text not null check (insta ~ '^@[A-Za-z0-9._]{1,30}$'),
  tipo text not null check (char_length(tipo) <= 60),
  estilo text not null check (char_length(estilo) <= 120),
  cidade text not null check (char_length(cidade) <= 120),
  referencias text[] not null check (cardinality(referencias) between 3 and 8),
  faturamento text not null check (char_length(faturamento) <= 40),
  dor text not null check (char_length(dor) <= 80),
  telefone text not null check (telefone ~ '^[0-9]{10,11}$'),
  origem text check (char_length(origem) <= 80),
  consentimento boolean not null check (consentimento = true),
  consentido_em timestamptz not null default now(),
  politica_versao text not null default '2026-12-12',
  created_at timestamptz not null default now()
);
create unique index leads_telefone_uq on public.leads (telefone);

alter table public.leads enable row level security;
create policy "anon insere lead" on public.leads for insert to anon with check (consentimento = true);
revoke all on public.leads from anon, authenticated;
grant insert on public.leads to anon;

create function public.ping() returns timestamptz language sql security definer set search_path = '' as $$ select now() $$;
revoke all on function public.ping() from public;
grant execute on function public.ping() to anon;
```

## Tarefas (fatiadas em TDD)
- [x] [CF-01] Config e payload: `src/lib/leads.js` com `montarPayload(dados, {origem})` — Testes: mapeia todos os campos de `validar().dados`, inclui `origem`, `consentimento: true`, `politica_versao`; não inclui o honeypot
- [x] [CF-02] `salvarLead(payload, {url, key, fetch})` — Testes: POST em `{url}/rest/v1/leads` com headers `apikey`, `Authorization: Bearer`, `Content-Type`, `Prefer: return=minimal`; body JSON; resolve `{ok:true}` em 201
- [x] [CF-03] Integração no `RaioXForm`: salva antes de mostrar o sucesso — Testes: com fetch mockado em 201, `envio` aparece e o evento `enviar_raio_x` é disparado só após salvar; botão fica desabilitado durante o envio
- [x] [CF-04] Honeypot no formulário — Testes: campo invisível (`aria-hidden`, `tabindex=-1`, `autocomplete=off`, fora da ordem de foco e do leitor de tela), vazio por padrão, sem `required`
- [x] [CF-05] Migration SQL versionada — Testes: arquivo contém `enable row level security`, policy de insert para `anon`, índice único em `telefone`, `revoke`/`grant` e função `ping`
- [x] [CF-06] Workflow de ping `.github/workflows/supabase-ping.yml` — Testes: cron 2x/semana, `workflow_dispatch`, chama `/rest/v1/rpc/ping` com `apikey`, falha se status != 200 (teste lê o YAML)
- [x] [CF-07] Deploy e env: `deploy.yml` e `.env.example` passam `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` — Testes: YAML do deploy contém as duas vars; `.env.example` as documenta
- [x] [CF-08] Privacidade — Testes: JSON da página não contém mais "não guarda esses dados" e cita que o Supabase guarda os dados enviados
- [x] [CI-01] Honeypot preenchido (bot) — Testes: nenhuma chamada `fetch`; UI mostra sucesso falso sem registrar
- [x] [CI-02] Supabase fora (rede/5xx) — Testes: `role="alert"`, dados mantidos, botão "Tentar de novo" e link para o direct (`negocio.instagramDm`); WhatsApp NÃO abre
- [x] [CI-03] Duplo clique/envio simultâneo — Testes: apenas um `fetch` (guarda `salvando`)
- [x] [CI-04] Telefone duplicado (409/23505) — Testes: mensagem amigável sem expor dados, sem `fetch` extra, canal de contato disponível
- [x] [CI-05] Sem consentimento ou validação falha — Testes: nenhuma chamada `fetch`; foco no primeiro campo inválido (comportamento atual preservado)
- [x] [CI-06] Sem `VITE_SUPABASE_*` — Testes: formulário funciona como hoje (sem `fetch`) e não quebra
- [x] [CI-07] Resposta 401/403/400 (RLS ou constraint) — Testes: tratado como erro genérico do CI-02, sem vazar detalhes técnicos na UI
- [x] [CI-08] Teste de segurança da RLS (manual/documentado) — Verificação: `GET /rest/v1/leads` com a anon key retorna vazio ou 401; registrar no README

## Fora do escopo
- Cloudflare Turnstile + Edge Function (fatia futura se houver spam).
- Painel/CRM, e-mail de notificação, exportação automática.
- Reescrita completa da política (retenção, operador, DPO).

## Como retomar (após `/clear`)
1. Rode `/clear`.
2. Digite `/nova-feature` e, nos argumentos, só: `continuar docs/specs/supabase-leads-raio-x.md`.
3. A skill deve ler este arquivo, pular a entrevista (Passo 0, plano já aprovado) e seguir: Passo 1 (branch `feat/supabase-leads-raio-x`) → 2 → 3 (mapa já feito, só confirmar) → 4 (testes vermelhos) → 5 → 6 (uma fatia por vez, marcando `[x]` aqui).
4. Antes do deploy: o usuário aplica a migration no projeto Supabase e cadastra as vars `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em Settings → Secrets and variables → Actions → Variables.
