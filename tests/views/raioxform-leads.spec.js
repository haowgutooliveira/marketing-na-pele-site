import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import RaioXForm from '../../src/components/RaioXForm.vue'
import { TIPOS, DORES, FATURAMENTOS } from '../../src/lib/raioxForm.js'

const RouterLink = { props: ['to'], template: '<a :href="to"><slot /></a>' }
const SUPABASE = { url: 'https://abc.supabase.co', key: 'anon-publica' }
const resposta = (status, corpo = '') => ({ ok: status >= 200 && status < 300, status, text: async () => corpo })
const montar = (props = {}) =>
  mount(RaioXForm, {
    props: { numero: '5511999999999', supabase: SUPABASE, ...props },
    global: { stubs: { RouterLink } },
    attachTo: document.body,
  })

async function preencher(w, extra = {}) {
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
    cidade: 'São Paulo/SP',
    dor: DORES[0],
    faturamento: FATURAMENTOS[1],
    telefone: '(11) 99999-8888',
    ...extra,
  }
  for (const [k, val] of Object.entries(v)) await w.find(`#rx-${k}`).setValue(val)
  await w.find('#rx-consentimento').setValue(extra.consentimento ?? true)
}
const enviar = async (w) => {
  await w.find('form').trigger('submit')
  await flushPromises()
}
const eventos = () => window.dataLayer.filter((e) => e.event === 'enviar_raio_x')

let fetchMock
beforeEach(() => {
  window.dataLayer = []
  localStorage.clear()
  document.body.innerHTML = ''
  fetchMock = vi.fn().mockResolvedValue(resposta(201))
  vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => vi.unstubAllGlobals())

describe('RaioXForm + Supabase: caminho feliz', () => {
  it('CF-03: salva o lead e só então mostra o sucesso e dispara enviar_raio_x', async () => {
    let liberar
    fetchMock.mockReturnValue(new Promise((r) => (liberar = r)))
    const w = montar({ origem: 'agenda-cheia-tatuador' })
    await preencher(w)
    await w.find('form').trigger('submit')
    await flushPromises()
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
    expect(eventos()).toHaveLength(0)
    expect(w.find('button[type="submit"]').attributes('disabled')).toBeDefined()
    liberar(resposta(201))
    await flushPromises()
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(true)
    expect(w.find('a[href^="https://wa.me/5511999999999"]').exists()).toBe(true)
    expect(eventos()).toHaveLength(1)
    const [url, opts] = fetchMock.mock.calls[0]
    expect(url).toBe('https://abc.supabase.co/rest/v1/leads')
    expect(JSON.parse(opts.body)).toMatchObject({
      nome: 'Ana Souza',
      telefone: '11999998888',
      origem: 'agenda-cheia-tatuador',
      consentimento: true,
    })
  })
  it('CF-04: o honeypot é invisível, fora do foco e do leitor de tela, vazio e sem required', () => {
    const w = montar()
    const campo = w.find('[data-teste="honeypot"]')
    expect(campo.exists()).toBe(true)
    expect(campo.attributes('tabindex')).toBe('-1')
    expect(campo.attributes('autocomplete')).toBe('off')
    expect(campo.attributes('required')).toBeUndefined()
    expect(campo.element.value).toBe('')
    expect(campo.element.closest('[aria-hidden="true"]')).not.toBeNull()
  })
})

describe('RaioXForm + Supabase: caminhos infelizes', () => {
  it('CI-01: honeypot preenchido não chama fetch e mostra sucesso falso', async () => {
    const w = montar()
    await preencher(w)
    await w.find('[data-teste="honeypot"]').setValue('http://spam.example')
    await enviar(w)
    expect(fetchMock).not.toHaveBeenCalled()
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(true)
  })
  it('CI-02: Supabase fora mostra alerta, mantém os dados, oferece tentar de novo e o direct, sem abrir o WhatsApp', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))
    const w = montar()
    await preencher(w)
    await enviar(w)
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
    expect(w.find('a[href^="https://wa.me"]').exists()).toBe(false)
    expect(w.find('[data-teste="erro-envio"]').attributes('role')).toBe('alert')
    expect(w.find('#rx-nome').element.value).toBe('Ana Souza')
    expect(w.findAll('div[data-teste="chip"]')).toHaveLength(3)
    expect(w.find('[data-teste="tentar-de-novo"]').exists()).toBe(true)
    expect(w.find('a[href="https://ig.me/m/mktnapele"]').exists()).toBe(true)
    expect(eventos()).toHaveLength(0)
  })
  it('CI-02: "Tentar de novo" reenvia e, dando certo, segue para o sucesso', async () => {
    fetchMock.mockResolvedValueOnce(resposta(503)).mockResolvedValueOnce(resposta(201))
    const w = montar()
    await preencher(w)
    await enviar(w)
    await w.find('[data-teste="tentar-de-novo"]').trigger('click')
    await flushPromises()
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(true)
    expect(w.find('[data-teste="erro-envio"]').exists()).toBe(false)
  })
  it('CI-03: duplo clique ou envio simultâneo faz um só fetch', async () => {
    let liberar
    fetchMock.mockReturnValue(new Promise((r) => (liberar = r)))
    const w = montar()
    await preencher(w)
    await w.find('form').trigger('submit')
    await w.find('form').trigger('submit')
    await w.find('form').trigger('submit')
    liberar(resposta(201))
    await flushPromises()
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(eventos()).toHaveLength(1)
  })
  it('CI-04: telefone duplicado mostra mensagem amigável com o canal, sem expor dados nem reenviar', async () => {
    fetchMock.mockResolvedValue(
      resposta(409, '{"code":"23505","details":"Key (telefone)=(11999998888) already exists."}'),
    )
    const w = montar()
    await preencher(w)
    await enviar(w)
    const aviso = w.find('[data-teste="duplicado"]')
    expect(aviso.text()).toContain('Já recebemos um pedido com esse WhatsApp')
    expect(w.text()).not.toContain('23505')
    expect(w.text()).not.toContain('11999998888')
    expect(aviso.find('a[href^="https://wa.me/5511999999999"]').exists()).toBe(true)
    expect(w.find('[data-teste="tentar-de-novo"]').exists()).toBe(false)
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
  it('CI-04: sem número de WhatsApp, o canal do duplicado é o direct', async () => {
    fetchMock.mockResolvedValue(resposta(409))
    const w = montar({ numero: '' })
    await preencher(w)
    await enviar(w)
    expect(w.find('[data-teste="duplicado"] a[href="https://ig.me/m/mktnapele"]').exists()).toBe(true)
  })
  it('CI-05: sem consentimento ou com validação falha, nenhum fetch e o foco vai ao primeiro inválido', async () => {
    const w = montar()
    await preencher(w, { consentimento: false, telefone: '999' })
    await enviar(w)
    expect(fetchMock).not.toHaveBeenCalled()
    expect(document.activeElement.id).toBe('rx-telefone')
    expect(w.find('#erro-consentimento').exists()).toBe(true)
  })
  it('campo longo (>120) é barrado na validação, sem fetch, e o alerta antigo some', async () => {
    fetchMock.mockResolvedValue(resposta(409))
    const w = montar()
    await preencher(w)
    await enviar(w)
    expect(w.find('[data-teste="duplicado"]').exists()).toBe(true)
    await w.find('#rx-cidade').setValue('x'.repeat(150))
    await enviar(w)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(w.find('#erro-cidade').exists()).toBe(true)
    expect(w.find('[data-teste="duplicado"]').exists()).toBe(false)
  })
  it('CI-06: sem VITE_SUPABASE_*, funciona como antes (vai direto ao WhatsApp, sem fetch)', async () => {
    const w = montar({ supabase: null })
    await preencher(w)
    await enviar(w)
    expect(fetchMock).not.toHaveBeenCalled()
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(true)
    expect(w.find('a[href^="https://wa.me/5511999999999"]').exists()).toBe(true)
    expect(eventos()).toHaveLength(1)
  })
  it.each([400, 401, 403])('CI-07: resposta %i vira erro genérico, sem detalhe técnico na tela', async (status) => {
    fetchMock.mockResolvedValue(resposta(status, '{"message":"new row violates row-level security policy"}'))
    const w = montar()
    await preencher(w)
    await enviar(w)
    expect(w.find('[data-teste="erro-envio"]').exists()).toBe(true)
    expect(w.text()).not.toMatch(/row-level|policy|RLS|apikey|supabase/i)
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
  })
})

describe('F3: triagem da faixa mais baixa (Até R$ 3.000)', () => {
  const triagem = (w) => w.find('[data-teste="triagem"]')
  const eventosTriagem = () => window.dataLayer.filter((e) => e.event === 'enviar_raio_x_triagem')

  it('F3-CF-04: o lead é salvo com a faixa e aparece só o agradecimento, sem prometer nada', async () => {
    const w = montar()
    await preencher(w, { faturamento: FATURAMENTOS[0] })
    await enviar(w)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).faturamento).toBe(FATURAMENTOS[0])
    const t = triagem(w)
    expect(t.exists()).toBe(true)
    expect(t.find('h2').text()).toBe('Recebemos os seus dados.')
    expect(t.text()).toContain('Retornamos pelo WhatsApp que você informou.')
    expect(t.find('ol').exists()).toBe(false)
    expect(t.find('a').exists()).toBe(false)
    expect(t.text()).not.toMatch(/raio-x|e-?book|dias úteis|20 minutos|direct/i)
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
    expect(w.find('form').isVisible()).toBe(false)
  })
  it('F3-CF-04: mede enviar_raio_x_triagem (sem faixa) e não enviar_raio_x', async () => {
    localStorage.setItem('mnp_consent', 'aceito')
    const w = montar({ origem: 'agenda-cheia-tatuador' })
    await preencher(w, { faturamento: FATURAMENTOS[0] })
    await enviar(w)
    expect(eventos()).toHaveLength(0)
    expect(eventosTriagem()).toHaveLength(1)
    expect(JSON.stringify(eventosTriagem()[0])).not.toContain('R$')
  })
  it('F3-CI-01: a faixa seguinte segue o fluxo de hoje (3 passos e enviar_raio_x)', async () => {
    const w = montar()
    await preencher(w, { faturamento: FATURAMENTOS[1] })
    await enviar(w)
    expect(triagem(w).exists()).toBe(false)
    expect(w.findAll('[data-teste="sucesso"] ol li')).toHaveLength(3)
    expect(eventos()).toHaveLength(1)
    expect(eventosTriagem()).toHaveLength(0)
  })
  it('F3-CI-01: se o salvamento falha, mostra o erro e não o agradecimento', async () => {
    fetchMock.mockResolvedValue(resposta(500))
    const w = montar()
    await preencher(w, { faturamento: FATURAMENTOS[0] })
    await enviar(w)
    expect(triagem(w).exists()).toBe(false)
    expect(w.find('[data-teste="tentar-de-novo"]').exists()).toBe(true)
    expect(eventosTriagem()).toHaveLength(0)
  })
  it('F3-CI-01: sem Supabase configurado, a triagem também agradece', async () => {
    const w = montar({ supabase: null })
    await preencher(w, { faturamento: FATURAMENTOS[0] })
    await enviar(w)
    expect(fetchMock).not.toHaveBeenCalled()
    expect(triagem(w).exists()).toBe(true)
  })
})
