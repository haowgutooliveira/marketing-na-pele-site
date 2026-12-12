import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { parse } from 'yaml'
import privacidade from '../src/content/paginas/privacidade.json'

const ler = (p) => readFileSync(resolve(p), 'utf-8')

describe('migration do Supabase (CF-05)', () => {
  const caminho = 'supabase/migrations/0001_leads.sql'
  it('existe e cria a tabela leads com RLS ligada', () => {
    expect(existsSync(resolve(caminho))).toBe(true)
    const sql = ler(caminho)
    expect(sql).toMatch(/create table public\.leads/i)
    expect(sql).toMatch(/alter table public\.leads enable row level security/i)
  })
  it('só o papel anon insere, com consentimento verdadeiro, e nada mais', () => {
    const sql = ler(caminho)
    expect(sql).toMatch(/create policy .* on public\.leads for insert to anon with check \(consentimento = true\)/i)
    expect(sql).toMatch(/revoke all on public\.leads from anon, authenticated/i)
    expect(sql).toMatch(/grant insert on public\.leads to anon/i)
    expect(sql).not.toMatch(/for (select|update|delete)/i)
    expect(sql).not.toMatch(/grant (select|update|delete)/i)
  })
  it('tem índice único em telefone e as restrições de formato', () => {
    const sql = ler(caminho)
    expect(sql).toMatch(/create unique index leads_telefone_uq on public\.leads \(telefone\)/i)
    expect(sql).toMatch(/\[0-9\]\{10,11\}/)
    expect(sql).toMatch(/cardinality\(referencias\) between 3 and 8/i)
  })
  it('define ping() seguro, com search_path vazio, liberado só para anon', () => {
    const sql = ler(caminho)
    expect(sql).toMatch(/create (or replace )?function public\.ping\(\)/i)
    expect(sql).toMatch(/security definer set search_path = ''/i)
    expect(sql).toMatch(/revoke all on function public\.ping\(\) from public/i)
    expect(sql).toMatch(/grant execute on function public\.ping\(\) to anon/i)
  })
})

describe('workflow de ping (CF-06)', () => {
  const caminho = '.github/workflows/supabase-ping.yml'
  const y = () => parse(ler(caminho))
  it('roda por cron 2x por semana e também manualmente', () => {
    const w = y()
    const crons = w.on.schedule.map((s) => s.cron)
    expect(crons).toHaveLength(1)
    expect(crons[0].split(' ')[4].split(',')).toHaveLength(2)
    expect(w.on).toHaveProperty('workflow_dispatch')
  })
  it('chama a RPC ping com apikey e falha se o status não for 200', () => {
    const txt = ler(caminho)
    expect(txt).toContain('/rest/v1/rpc/ping')
    expect(txt).toMatch(/apikey/)
    expect(txt).toContain('vars.VITE_SUPABASE_URL')
    expect(txt).toContain('vars.VITE_SUPABASE_ANON_KEY')
    expect(txt).toMatch(/!=\s*"?200"?|-ne\s*200/)
    expect(txt).toMatch(/exit 1/)
  })
  it('não pede permissões além de leitura', () => {
    expect(y().permissions).toEqual({ contents: 'read' })
  })
})

describe('deploy e variáveis (CF-07)', () => {
  it('o deploy repassa as duas variáveis ao build', () => {
    const txt = ler('.github/workflows/deploy.yml')
    expect(txt).toContain('VITE_SUPABASE_URL: ${{ vars.VITE_SUPABASE_URL }}')
    expect(txt).toContain('VITE_SUPABASE_ANON_KEY: ${{ vars.VITE_SUPABASE_ANON_KEY }}')
  })
  it('.env.example documenta as duas e nunca a service_role', () => {
    const txt = ler('.env.example')
    expect(txt).toContain('VITE_SUPABASE_URL=')
    expect(txt).toContain('VITE_SUPABASE_ANON_KEY=')
    expect(txt).not.toMatch(/service_role\s*=/i)
  })
})

describe('política de privacidade (CF-08)', () => {
  const textos = JSON.stringify(privacidade)
  it('não diz mais que o site não guarda os dados', () => {
    expect(textos).not.toMatch(/não guarda esses dados/i)
  })
  it('informa que o Supabase guarda os dados enviados', () => {
    expect(textos).toMatch(/Supabase/)
    expect(textos).toMatch(/guard/i)
  })
})

describe('segurança da RLS documentada (CI-08)', () => {
  it('o README explica como verificar que a anon key não lê a tabela', () => {
    const txt = ler('README.md')
    expect(txt).toMatch(/Supabase/)
    expect(txt).toContain('/rest/v1/leads')
    expect(txt).toMatch(/anon/i)
  })
})
