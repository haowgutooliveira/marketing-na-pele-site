import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { configPlaces, buscarCidades, detalhesCidade, criarBusca, novoSessionToken } from '../src/lib/places.js'

const cfg = { key: 'chave-publica-teste', sessionToken: 'sessao-1' }
const resposta = (status, corpo = {}) => ({ ok: status >= 200 && status < 300, status, json: async () => corpo })

const sugestao = (placeId, principal, secundario) => ({
  placePrediction: {
    placeId,
    text: { text: `${principal}, ${secundario}` },
    structuredFormat: { mainText: { text: principal }, secondaryText: { text: secundario } },
  },
})

const detalhesSantos = {
  id: 'ChIJsantos',
  displayName: { text: 'Santos' },
  location: { latitude: -23.9608, longitude: -46.3336 },
  addressComponents: [
    { longText: 'Santos', shortText: 'Santos', types: ['administrative_area_level_2', 'political'] },
    { longText: 'São Paulo', shortText: 'SP', types: ['administrative_area_level_1', 'political'] },
    { longText: 'Brasil', shortText: 'BR', types: ['country', 'political'] },
  ],
}

describe('configPlaces (CF-01, CI-04)', () => {
  it('devolve a chave quando VITE_GOOGLE_MAPS_KEY está preenchida', () => {
    expect(configPlaces({ VITE_GOOGLE_MAPS_KEY: ' abc123 ' })).toEqual({ key: 'abc123' })
  })
  it('sem chave (ausente ou vazia) devolve null', () => {
    expect(configPlaces({})).toBeNull()
    expect(configPlaces({ VITE_GOOGLE_MAPS_KEY: '  ' })).toBeNull()
    expect(configPlaces(undefined)).toBeNull()
  })
})

describe('buscarCidades (CF-02)', () => {
  it('faz POST em places:autocomplete com chave, país BR, pt-BR, tipo cidade e sessionToken', async () => {
    const fetch = vi.fn().mockResolvedValue(resposta(200, { suggestions: [] }))
    await buscarCidades('santo', { ...cfg, fetch })
    const [url, opts] = fetch.mock.calls[0]
    expect(url).toBe('https://places.googleapis.com/v1/places:autocomplete')
    expect(opts.method).toBe('POST')
    expect(opts.headers).toMatchObject({ 'Content-Type': 'application/json', 'X-Goog-Api-Key': 'chave-publica-teste' })
    expect(JSON.parse(opts.body)).toEqual({
      input: 'santo',
      includedPrimaryTypes: ['(cities)'],
      includedRegionCodes: ['br'],
      languageCode: 'pt-BR',
      sessionToken: 'sessao-1',
    })
  })
  it('mapeia as sugestões para opções com id, texto "Cidade - UF" e secundário', async () => {
    const fetch = vi.fn().mockResolvedValue(
      resposta(200, {
        suggestions: [sugestao('p1', 'Santos', 'SP, Brasil'), sugestao('p2', 'Santo André', 'SP, Brasil')],
      }),
    )
    const r = await buscarCidades('santo', { ...cfg, fetch })
    expect(r).toEqual({
      ok: true,
      opcoes: [
        { id: 'p1', texto: 'Santos - SP', secundario: 'Brasil' },
        { id: 'p2', texto: 'Santo André - SP', secundario: 'Brasil' },
      ],
    })
  })
  it('sem resultados (corpo vazio) devolve ok com lista vazia (CI-06)', async () => {
    const fetch = vi.fn().mockResolvedValue(resposta(200, {}))
    expect(await buscarCidades('zzzz', { ...cfg, fetch })).toEqual({ ok: true, opcoes: [] })
  })
  it('descarta resultado sem UF de 2 letras ou sem placePrediction (CI-09)', async () => {
    const fetch = vi.fn().mockResolvedValue(
      resposta(200, {
        suggestions: [
          sugestao('p1', 'Santos', 'SP, Brasil'),
          sugestao('p2', 'Santos', 'Portugal'),
          { queryPrediction: { text: { text: 'santos' } } },
        ],
      }),
    )
    const r = await buscarCidades('santos', { ...cfg, fetch })
    expect(r.opcoes.map((o) => o.id)).toEqual(['p1'])
  })
  it('4xx, 5xx e cota estourada viram { ok: false } sem detalhes técnicos (CI-03)', async () => {
    for (const s of [400, 403, 429, 500]) {
      const fetch = vi.fn().mockResolvedValue(resposta(s, { error: { message: 'segredo' } }))
      expect(await buscarCidades('santos', { ...cfg, fetch })).toEqual({ ok: false })
    }
  })
  it('falha de rede vira { ok: false }', async () => {
    const fetch = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))
    expect(await buscarCidades('santos', { ...cfg, fetch })).toEqual({ ok: false })
  })
  it('requisição abortada devolve { ok: false, abortada: true }', async () => {
    const abort = Object.assign(new Error('abortou'), { name: 'AbortError' })
    const fetch = vi.fn().mockRejectedValue(abort)
    expect(await buscarCidades('santos', { ...cfg, fetch })).toEqual({ ok: false, abortada: true })
  })
  it('repassa o signal ao fetch', async () => {
    const fetch = vi.fn().mockResolvedValue(resposta(200, {}))
    const ctrl = new AbortController()
    await buscarCidades('santos', { ...cfg, fetch, signal: ctrl.signal })
    expect(fetch.mock.calls[0][1].signal).toBe(ctrl.signal)
  })
})

describe('detalhesCidade (CF-03, CI-05)', () => {
  it('faz GET no lugar com FieldMask mínimo e a mesma sessionToken', async () => {
    const fetch = vi.fn().mockResolvedValue(resposta(200, detalhesSantos))
    await detalhesCidade('ChIJsantos', { ...cfg, fetch })
    const [url, opts] = fetch.mock.calls[0]
    expect(url).toBe('https://places.googleapis.com/v1/places/ChIJsantos?languageCode=pt-BR&sessionToken=sessao-1')
    expect(opts.method ?? 'GET').toBe('GET')
    expect(opts.headers).toMatchObject({
      'X-Goog-Api-Key': 'chave-publica-teste',
      'X-Goog-FieldMask': 'id,displayName,addressComponents,location',
    })
  })
  it('extrai cidade, UF (2 letras), place_id e coordenadas', async () => {
    const fetch = vi.fn().mockResolvedValue(resposta(200, detalhesSantos))
    expect(await detalhesCidade('ChIJsantos', { ...cfg, fetch })).toEqual({
      ok: true,
      local: {
        cidade: 'Santos - SP',
        cidade_nome: 'Santos',
        uf: 'SP',
        place_id: 'ChIJsantos',
        latitude: -23.9608,
        longitude: -46.3336,
      },
    })
  })
  it('lugar fora do Brasil ou sem UF é recusado (CI-09)', async () => {
    const fora = {
      ...detalhesSantos,
      addressComponents: [{ longText: 'Portugal', shortText: 'PT', types: ['country', 'political'] }],
    }
    const fetch = vi.fn().mockResolvedValue(resposta(200, fora))
    expect(await detalhesCidade('x', { ...cfg, fetch })).toEqual({ ok: false })
  })
  it('placeId com caracteres perigosos é codificado na URL', async () => {
    const fetch = vi.fn().mockResolvedValue(resposta(200, detalhesSantos))
    await detalhesCidade('a/b?c', { ...cfg, fetch })
    expect(fetch.mock.calls[0][0]).toContain('/places/a%2Fb%3Fc?')
  })
  it('erro HTTP ou de rede vira { ok: false }', async () => {
    expect(await detalhesCidade('x', { ...cfg, fetch: vi.fn().mockResolvedValue(resposta(500)) })).toEqual({
      ok: false,
    })
    expect(await detalhesCidade('x', { ...cfg, fetch: vi.fn().mockRejectedValue(new Error('rede')) })).toEqual({
      ok: false,
    })
  })
})

describe('criarBusca — debounce e descarte de resposta antiga (CF-04, CI-07, CI-08)', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  const montar = (buscar) => {
    const aoResultado = vi.fn()
    const aoIniciar = vi.fn()
    const busca = criarBusca({ buscar, aoResultado, aoIniciar })
    return { busca, aoResultado, aoIniciar }
  }

  it('várias teclas seguidas viram uma só chamada, 300 ms depois da última', async () => {
    const buscar = vi.fn().mockResolvedValue({ ok: true, opcoes: [] })
    const { busca } = montar(buscar)
    busca.digitar('san')
    vi.advanceTimersByTime(200)
    busca.digitar('sant')
    vi.advanceTimersByTime(200)
    busca.digitar('santo')
    vi.advanceTimersByTime(299)
    expect(buscar).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1)
    expect(buscar).toHaveBeenCalledTimes(1)
    expect(buscar.mock.calls[0][0]).toBe('santo')
  })
  it('menos de 3 letras (ou só espaços) não chama a API e limpa o estado', async () => {
    const buscar = vi.fn()
    const { busca, aoResultado } = montar(buscar)
    busca.digitar('sa')
    busca.digitar('     ')
    await vi.advanceTimersByTimeAsync(1000)
    expect(buscar).not.toHaveBeenCalled()
    expect(aoResultado).toHaveBeenLastCalledWith(null)
  })
  it('avisa quando uma busca começa (para mostrar "Buscando...")', async () => {
    const buscar = vi.fn().mockResolvedValue({ ok: true, opcoes: [] })
    const { busca, aoIniciar } = montar(buscar)
    busca.digitar('santos')
    await vi.advanceTimersByTimeAsync(300)
    expect(aoIniciar).toHaveBeenCalledTimes(1)
  })
  it('resposta lenta da busca 1 não sobrescreve a da busca 2 e a primeira é abortada', async () => {
    let soltar1
    const sinais = []
    const buscar = vi.fn((texto, { signal }) => {
      sinais.push(signal)
      if (texto === 'santos') return new Promise((r) => (soltar1 = () => r({ ok: true, opcoes: [{ id: 'velha' }] })))
      return Promise.resolve({ ok: true, opcoes: [{ id: 'nova' }] })
    })
    const { busca, aoResultado } = montar(buscar)
    busca.digitar('santos')
    await vi.advanceTimersByTimeAsync(300)
    busca.digitar('santo andre')
    await vi.advanceTimersByTimeAsync(300)
    expect(sinais[0].aborted).toBe(true)
    soltar1()
    await vi.advanceTimersByTimeAsync(0)
    const resultados = aoResultado.mock.calls.map((c) => c[0]).filter(Boolean)
    expect(resultados.map((r) => r.opcoes[0].id)).toEqual(['nova'])
  })
  it('cancelar() impede a chamada pendente e ignora resposta em voo', async () => {
    const buscar = vi.fn().mockResolvedValue({ ok: true, opcoes: [] })
    const { busca, aoResultado } = montar(buscar)
    busca.digitar('santos')
    busca.cancelar()
    await vi.advanceTimersByTimeAsync(1000)
    expect(buscar).not.toHaveBeenCalled()
    expect(aoResultado).not.toHaveBeenCalledWith(expect.objectContaining({ ok: true }))
  })
  it('respostas abortadas não chegam ao aoResultado', async () => {
    const buscar = vi.fn().mockResolvedValue({ ok: false, abortada: true })
    const { busca, aoResultado } = montar(buscar)
    busca.digitar('santos')
    await vi.advanceTimersByTimeAsync(300)
    expect(aoResultado).not.toHaveBeenCalledWith(expect.objectContaining({ abortada: true }))
  })
})

describe('novoSessionToken (CF-05)', () => {
  it('gera tokens diferentes a cada chamada, no formato uuid', () => {
    const a = novoSessionToken()
    const b = novoSessionToken()
    expect(a).toMatch(/^[0-9a-f-]{36}$/)
    expect(a).not.toBe(b)
  })
})
