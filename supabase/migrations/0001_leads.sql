-- Leads do formulário Raio-X (site estático, sem backend).
-- A anon key é pública: a proteção é a RLS. O papel anon só consegue INSERT.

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

-- Ping agendado: mantém o projeto ativo no plano gratuito. Devolve só a hora do servidor.
create function public.ping() returns timestamptz language sql security definer set search_path = '' as $$ select now() $$;

revoke all on function public.ping() from public;
grant execute on function public.ping() to anon;
