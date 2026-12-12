import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import RaioXForm from '../../src/components/RaioXForm.vue'
import { TIPOS, DORES, FATURAMENTOS } from '../../src/lib/raioxForm.js'

const RouterLink = { props: ['to'], template: '<a :href="to"><slot /></a>' }
const SUPABASE = { url: 'https://abc.supabase.co', key: 'anon-publica' }
const PLACES = { key: 'chave-teste', atraso: 0 }

const json = (status, corpo = {}) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => corpo,
  text: async () => '',
})
const sugestao = (id, nome, sec = 'SP, Brasil') => ({
  placePrediction: { placeId: id, structuredFormat: { mainText: { text: nome }, secondaryText: { text: sec } } },
})
const SANTOS = {
  id: 'ChIJsantos',
  displayName: { text: 'Santos' },
  location: { latitude: -23.9608, longitude: -46.3336 },
  addressComponents: [
    { shortText: 'SP', types: ['administrative_area_level_1'] },
    { shortText: 'BR', types: ['country'] },
  ],
}

let fetchMock
function rotear({ busca, detalhes, banco } = {}) {
  fetchMock = vi.fn(async (url) => {
    if (String(url).includes('places:autocomplete'))
      return (busca ?? (() => json(200, { suggestions: [sugestao('ChIJsantos', 'Santos')] })))()
    if (String(url).includes('/v1/places/')) return (detalhes ?? (() => json(200, SANTOS)))()
    return (banco ?? (() => json(201)))()
  })
  vi.stubGlobal('fetch', fetchMock)
}
const chamadasBanco = () => fetchMock.mock.calls.filter(([u]) => String(u).includes('supabase.co'))
const chamadasGoogle = () => fetchMock.mock.calls.filter(([u]) => String(u).includes('googleapis.com'))
const corpoBanco = () => JSON.parse(chamadasBanco()[0][1].body)
const esperar = () => new Promise((r) => setTimeout(r, 10))

const montar = (props = {}) =>
  mount(RaioXForm, {
    props: { numero: '5511999999999', supabase: SUPABASE, places: PLACES, ...props },
    global: { stubs: { RouterLink } },
    attachTo: document.body,
  })

async function preencherSemCidade(w) {
  const i = w.find('#rx-referencias')
  for (const r of ['ref.um', 'ref.dois', 'ref.tres']) {
    await i.setValue(r)
    await i.trigger('keydown', { key: 'Enter' })
  }
  const v = {
    nome: 'Ana Souza',
    insta: 'ana.tattoo',
    tipo: TIPOS[0],
    estilo: 'fineline',
    dor: DORES[0],
    faturamento: FATURAMENTOS[1],
    telefone: '(11) 99999-8888',
  }
  for (const [k, val] of Object.entries(v)) await w.find(`#rx-${k}`).setValue(val)
  await w.find('#rx-consentimento').setValue(true)
}
async function digitarCidade(w, texto) {
  await w.find('#rx-cidade').setValue(texto)
  await esperar()
  await flushPromises()
}
async function escolherPrimeira(w) {
  await w.find('[role="option"]').trigger('click')
  await esperar()
  await flushPromises()
}
const enviar = async (w) => {
  await w.find('form').trigger('submit')
  await flushPromises()
}

beforeEach(() => {
  window.dataLayer = []
  localStorage.clear()
  document.body.innerHTML = ''
  rotear()
})
afterEach(() => vi.unstubAllGlobals())

describe('RaioXForm — cidade com Google, caminho feliz', () => {
  it('CF-06: digitar, escolher e enviar grava cidade, UF, place_id, coordenadas e cidade_verificada', async () => {
    const w = montar()
    await preencherSemCidade(w)
    await digitarCidade(w, 'Santos')
    expect(w.findAll('[role="option"]')).toHaveLength(1)
    expect(w.find('[data-teste="selo"]').text()).toBe('Powered by Google')
    await escolherPrimeira(w)
    expect(w.find('#rx-cidade').element.value).toBe('Santos - SP')
    await enviar(w)
    expect(corpoBanco()).toMatchObject({
      cidade: 'Santos - SP',
      cidade_nome: 'Santos',
      uf: 'SP',
      place_id: 'ChIJsantos',
      latitude: -23.9608,
      longitude: -46.3336,
      cidade_verificada: true,
    })
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(true)
  })
  it('CF-05: busca e detalhes usam o mesmo sessionToken; a próxima digitação usa outro', async () => {
    const w = montar()
    await digitarCidade(w, 'Santos')
    await escolherPrimeira(w)
    const [, optsBusca] = chamadasGoogle()[0]
    const urlDetalhes = chamadasGoogle()[1][0]
    const token = JSON.parse(optsBusca.body).sessionToken
    expect(urlDetalhes).toContain(`sessionToken=${token}`)
    await digitarCidade(w, 'Santo André')
    const novo = JSON.parse(chamadasGoogle().at(-1)[1].body).sessionToken
    expect(novo).not.toBe(token)
  })
  it('o × limpa o campo e a escolha, e exige escolher de novo', async () => {
    const w = montar()
    await preencherSemCidade(w)
    await digitarCidade(w, 'Santos')
    await escolherPrimeira(w)
    await w.find('[data-teste="limpar"]').trigger('click')
    expect(w.find('#rx-cidade').element.value).toBe('')
    await enviar(w)
    expect(w.find('#erro-cidade').exists()).toBe(true)
    expect(chamadasBanco()).toHaveLength(0)
  })
})

describe('RaioXForm — cidade com Google, caminhos infelizes', () => {
  it('CI-01: enviar sem escolher da lista mostra o erro, foca o campo e não salva', async () => {
    const w = montar()
    await preencherSemCidade(w)
    await digitarCidade(w, 'Santos')
    await enviar(w)
    expect(w.find('#erro-cidade').text()).toBe('Escolha a sua cidade na lista.')
    expect(document.activeElement).toBe(w.find('#rx-cidade').element)
    expect(chamadasBanco()).toHaveLength(0)
  })
  it('CI-02: editar o texto depois de escolher descarta a escolha', async () => {
    const w = montar()
    await preencherSemCidade(w)
    await digitarCidade(w, 'Santos')
    await escolherPrimeira(w)
    await w.find('#rx-cidade').setValue('Santos - SPP')
    await enviar(w)
    expect(w.find('#erro-cidade').text()).toBe('Escolha a sua cidade na lista.')
    expect(chamadasBanco()).toHaveLength(0)
  })
  it('CI-03: Google fora do ar avisa, libera texto livre e salva como não verificado', async () => {
    rotear({ busca: () => json(500) })
    const w = montar()
    await preencherSemCidade(w)
    await digitarCidade(w, 'Santos')
    expect(w.find('[data-teste="estado"]').text()).toContain('Busca indisponível')
    await w.find('#rx-cidade').setValue('Santos SP')
    await enviar(w)
    expect(corpoBanco()).toMatchObject({
      cidade: 'Santos SP',
      cidade_verificada: false,
      place_id: null,
      latitude: null,
      longitude: null,
      uf: null,
      cidade_nome: null,
    })
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(true)
  })
  it('CI-04: sem chave não chama o Google e salva texto livre como não verificado', async () => {
    const w = montar({ places: null })
    await preencherSemCidade(w)
    await digitarCidade(w, 'Santos SP')
    expect(chamadasGoogle()).toHaveLength(0)
    await enviar(w)
    expect(corpoBanco()).toMatchObject({ cidade: 'Santos SP', cidade_verificada: false, place_id: null })
  })
  it('CI-05: falha só nos detalhes cai para texto livre com o texto escolhido, não verificado', async () => {
    rotear({ detalhes: () => json(500) })
    const w = montar()
    await preencherSemCidade(w)
    await digitarCidade(w, 'Santos')
    await escolherPrimeira(w)
    expect(w.find('#rx-cidade').element.value).toBe('Santos - SP')
    await enviar(w)
    expect(corpoBanco()).toMatchObject({ cidade: 'Santos - SP', cidade_verificada: false, place_id: null })
  })
  it('CI-06: zero resultados mostra "Nenhuma cidade encontrada" e segue exigindo a lista', async () => {
    rotear({ busca: () => json(200, {}) })
    const w = montar()
    await preencherSemCidade(w)
    await digitarCidade(w, 'Zzzzzz')
    expect(w.find('[data-teste="estado"]').text()).toBe('Nenhuma cidade encontrada')
    await enviar(w)
    expect(w.find('#erro-cidade').exists()).toBe(true)
  })
  it('CI-08: menos de 3 letras não chama o Google; o campo limita 120 caracteres', async () => {
    const w = montar()
    await digitarCidade(w, 'sa')
    expect(chamadasGoogle()).toHaveLength(0)
    expect(w.find('#rx-cidade').attributes('maxlength')).toBe('120')
  })
  it('acessibilidade: o campo mantém label, aria-invalid e aria-describedby do erro', async () => {
    const w = montar()
    await enviar(w)
    const i = w.find('#rx-cidade')
    expect(w.find('label[for="rx-cidade"]').text()).toBe('Cidade e estado')
    expect(i.attributes('aria-invalid')).toBe('true')
    expect(i.attributes('aria-describedby')).toBe('erro-cidade')
    expect(i.attributes('role')).toBe('combobox')
  })
})
