import { describe, it, expect, vi } from 'vitest'
import { montarPayload, salvarLead, configSupabase } from '../src/lib/leads.js'
import { validar, TIPOS, DORES, FATURAMENTOS } from '../src/lib/raioxForm.js'

const entrada = {
  nome: 'Ana Souza',
  insta: 'ana.tattoo',
  tipo: TIPOS[0],
  estilo: 'fineline',
  cidade: 'São Paulo/SP',
  dor: DORES[0],
  faturamento: FATURAMENTOS[1],
  telefone: '(11) 99999-8888',
  referencias: ['@ref.um', '@ref.dois', '@ref.tres'],
  consentimento: true,
}
const cfg = { url: 'https://abc.supabase.co', key: 'anon-publica' }
const resposta = (status, corpo = '') => ({ ok: status >= 200 && status < 300, status, text: async () => corpo })

describe('montarPayload (CF-01)', () => {
  it('mapeia todos os campos validados, a origem e o consentimento', () => {
    const { dados } = validar(entrada)
    const p = montarPayload(dados, { origem: 'agenda-cheia-tatuador' })
    expect(p).toEqual({
      nome: 'Ana Souza',
      insta: '@ana.tattoo',
      tipo: TIPOS[0],
      estilo: 'fineline',
      cidade: 'São Paulo/SP',
      referencias: ['@ref.um', '@ref.dois', '@ref.tres'],
      faturamento: FATURAMENTOS[1],
      dor: DORES[0],
      telefone: '11999998888',
      origem: 'agenda-cheia-tatuador',
      consentimento: true,
      cidade_nome: null,
      uf: null,
      place_id: null,
      latitude: null,
      longitude: null,
      cidade_verificada: false,
    })
  })
  it('origem vazia vira null e o honeypot nunca entra no payload', () => {
    const { dados } = validar({ ...entrada, website: 'http://spam' })
    const p = montarPayload({ ...dados, website: 'http://spam' }, {})
    expect(p.origem).toBeNull()
    expect(Object.keys(p)).not.toContain('website')
  })
})

describe('montarPayload com cidade do Google (CF-08)', () => {
  const local = {
    cidade: 'Santos - SP',
    cidade_nome: 'Santos',
    uf: 'SP',
    place_id: 'ChIJsantos',
    latitude: -23.9608,
    longitude: -46.3336,
  }
  it('inclui cidade estruturada, place_id, coordenadas e cidade_verificada=true', () => {
    const { dados } = validar({ ...entrada, cidade: 'Santos - SP', local })
    expect(montarPayload(dados, {})).toMatchObject({ ...local, cidade_verificada: true })
  })
  it('sem escolha da lista vai cidade_verificada=false e os campos do Google nulos', () => {
    const { dados } = validar(entrada)
    expect(montarPayload(dados, {})).toMatchObject({
      cidade: 'São Paulo/SP',
      cidade_nome: null,
      uf: null,
      place_id: null,
      latitude: null,
      longitude: null,
      cidade_verificada: false,
    })
  })
})

describe('salvarLead (CF-02, CI-02, CI-04, CI-07)', () => {
  const payload = montarPayload(validar(entrada).dados, { origem: 'x' })

  it('faz POST em /rest/v1/leads com os cabeçalhos do Supabase e resolve ok em 201', async () => {
    const fetch = vi.fn().mockResolvedValue(resposta(201))
    const r = await salvarLead(payload, { ...cfg, fetch })
    expect(r).toEqual({ ok: true })
    const [url, opts] = fetch.mock.calls[0]
    expect(url).toBe('https://abc.supabase.co/rest/v1/leads')
    expect(opts.method).toBe('POST')
    expect(opts.headers).toMatchObject({
      apikey: 'anon-publica',
      Authorization: 'Bearer anon-publica',
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    })
    expect(JSON.parse(opts.body)).toEqual(payload)
  })
  it('tira a barra final da URL', async () => {
    const fetch = vi.fn().mockResolvedValue(resposta(201))
    await salvarLead(payload, { url: 'https://abc.supabase.co/', key: 'k', fetch })
    expect(fetch.mock.calls[0][0]).toBe('https://abc.supabase.co/rest/v1/leads')
  })
  it('CI-04: 409 ou código 23505 vira motivo "duplicado"', async () => {
    expect(await salvarLead(payload, { ...cfg, fetch: vi.fn().mockResolvedValue(resposta(409)) })).toEqual({
      ok: false,
      motivo: 'duplicado',
    })
    const r = await salvarLead(payload, {
      ...cfg,
      fetch: vi.fn().mockResolvedValue(resposta(400, JSON.stringify({ code: '23505' }))),
    })
    expect(r).toEqual({ ok: false, motivo: 'duplicado' })
  })
  it('CI-02: rede fora ou 5xx viram motivo "erro"', async () => {
    expect(await salvarLead(payload, { ...cfg, fetch: vi.fn().mockRejectedValue(new TypeError('x')) })).toEqual({
      ok: false,
      motivo: 'erro',
    })
    expect(await salvarLead(payload, { ...cfg, fetch: vi.fn().mockResolvedValue(resposta(503)) })).toEqual({
      ok: false,
      motivo: 'erro',
    })
  })
  it('CI-07: 400/401/403 viram erro genérico, sem detalhes técnicos no retorno', async () => {
    for (const s of [400, 401, 403]) {
      const r = await salvarLead(payload, {
        ...cfg,
        fetch: vi.fn().mockResolvedValue(resposta(s, '{"message":"new row violates row-level security policy"}')),
      })
      expect(r).toEqual({ ok: false, motivo: 'erro' })
    }
  })
})

describe('configSupabase (CI-06)', () => {
  it('CI-07: no ambiente de teste não lê o Supabase do .env (setup zera as variáveis)', () => {
    expect(configSupabase()).toBeNull()
  })

  it('lê URL e chave das variáveis VITE_SUPABASE_*', () => {
    expect(configSupabase({ VITE_SUPABASE_URL: 'https://abc.supabase.co', VITE_SUPABASE_ANON_KEY: 'k' })).toEqual({
      url: 'https://abc.supabase.co',
      key: 'k',
    })
  })
  it('sem uma das duas, devolve null', () => {
    expect(configSupabase({})).toBeNull()
    expect(configSupabase({ VITE_SUPABASE_URL: 'https://abc.supabase.co' })).toBeNull()
    expect(configSupabase({ VITE_SUPABASE_ANON_KEY: 'k' })).toBeNull()
  })
  it('recusa URL que não seja https', () => {
    expect(configSupabase({ VITE_SUPABASE_URL: 'http://abc.supabase.co', VITE_SUPABASE_ANON_KEY: 'k' })).toBeNull()
  })
})
