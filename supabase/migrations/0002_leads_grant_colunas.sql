-- O papel anon só pode preencher as colunas do formulário; id, consentido_em, politica_versao e created_at ficam com os defaults do banco.
revoke insert on public.leads from anon;
grant insert (nome, insta, tipo, estilo, cidade, referencias, faturamento, dor, telefone, origem, consentimento)
  on public.leads to anon;
