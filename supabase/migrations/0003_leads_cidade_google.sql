-- Cidade estruturada vinda do autocomplete do Google (Places API New).
-- Colunas nulas para os leads antigos; cidade_verificada=false quando a cidade foi digitada à mão.

alter table public.leads
  add column cidade_nome text check (char_length(cidade_nome) <= 120),
  add column uf text check (uf ~ '^[A-Z]{2}$'),
  add column place_id text check (char_length(place_id) <= 300),
  add column latitude double precision check (latitude between -90 and 90),
  add column longitude double precision check (longitude between -180 and 180),
  add column cidade_verificada boolean not null default false,
  add constraint leads_cidade_verificada_ck check (not cidade_verificada or (place_id is not null and uf is not null));

-- O papel anon continua só inserindo, agora também nas colunas novas.
revoke insert on public.leads from anon;
grant insert (nome, insta, tipo, estilo, cidade, referencias, faturamento, dor, telefone, origem, consentimento,
  cidade_nome, uf, place_id, latitude, longitude, cidade_verificada)
  on public.leads to anon;
