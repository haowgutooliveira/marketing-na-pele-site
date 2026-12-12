import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import privacidade from '../src/content/paginas/privacidade.json'

const ler = (p) => readFileSync(resolve(p), 'utf-8')

describe('migration 0003: cidade estruturada do Google (CF-09)', () => {
  const caminho = 'supabase/migrations/0003_leads_cidade_google.sql'
  it('existe e adiciona as colunas novas à tabela leads', () => {
    expect(existsSync(resolve(caminho))).toBe(true)
    const sql = ler(caminho)
    expect(sql).toMatch(/alter table public\.leads/i)
    for (const c of ['cidade_nome', 'uf', 'place_id', 'latitude', 'longitude', 'cidade_verificada'])
      expect(sql, c).toMatch(new RegExp(`add column ${c} `, 'i'))
  })
  it('valida formato: UF com 2 letras maiúsculas, faixas de latitude/longitude, tamanhos', () => {
    const sql = ler(caminho)
    expect(sql).toMatch(/uf ~ '\^\[A-Z\]\{2\}\$'/)
    expect(sql).toMatch(/latitude between -90 and 90/i)
    expect(sql).toMatch(/longitude between -180 and 180/i)
    expect(sql).toMatch(/char_length\(place_id\) <= 300/i)
  })
  it('cidade_verificada é boolean not null default false (leads antigos) e exige place_id e uf', () => {
    const sql = ler(caminho)
    expect(sql).toMatch(/cidade_verificada boolean not null default false/i)
    expect(sql).toMatch(/not cidade_verificada or \(place_id is not null and uf is not null\)/i)
  })
  it('o anon continua só inserindo, agora também nas colunas novas, sem ganhar select/update/delete', () => {
    const sql = ler(caminho)
    expect(sql).toMatch(/revoke insert on public\.leads from anon/i)
    const grant = sql.match(/grant insert \(([^)]*)\)\s+on public\.leads to anon/i)
    expect(grant).not.toBeNull()
    const colunas = grant[1].split(',').map((c) => c.trim())
    for (const c of [
      'nome',
      'insta',
      'tipo',
      'estilo',
      'cidade',
      'referencias',
      'faturamento',
      'dor',
      'telefone',
      'origem',
      'consentimento',
      'cidade_nome',
      'uf',
      'place_id',
      'latitude',
      'longitude',
      'cidade_verificada',
    ])
      expect(colunas, c).toContain(c)
    expect(colunas).not.toContain('id')
    expect(colunas).not.toContain('created_at')
    expect(sql).not.toMatch(/grant (select|update|delete)/i)
  })
})

describe('chave do Google e documentação (CF-10)', () => {
  it('o deploy repassa VITE_GOOGLE_MAPS_KEY ao build', () => {
    expect(ler('.github/workflows/deploy.yml')).toContain('VITE_GOOGLE_MAPS_KEY: ${{ vars.VITE_GOOGLE_MAPS_KEY }}')
  })
  it('.env.example documenta a variável, vazia, e lembra de restringir a chave', () => {
    const txt = ler('.env.example')
    expect(txt).toMatch(/^VITE_GOOGLE_MAPS_KEY=$/m)
    expect(txt).toMatch(/restri/i)
  })
  it('o README explica como criar e restringir a chave e o fallback sem ela', () => {
    const txt = ler('README.md')
    expect(txt).toContain('VITE_GOOGLE_MAPS_KEY')
    expect(txt).toMatch(/Places API \(New\)/)
    expect(txt).toMatch(/referrer|referência HTTP/i)
    expect(txt).toMatch(/texto livre/i)
  })
  it('a política de privacidade cita o Google Maps e o que é enviado a ele', () => {
    const blocos = JSON.stringify(privacidade)
    expect(blocos).toMatch(/Google Maps/)
    expect(blocos).toMatch(/cidade/i)
    expect(blocos).toMatch(/latitude|coordenadas/i)
  })
})
