import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import RaioXForm from '../../src/components/RaioXForm.vue'
import { TIPOS, DORES } from '../../src/lib/raioxForm.js'

const RouterLink = { props: ['to'], template: '<a :href="to"><slot /></a>' }
const montar = (props = {}) => mount(RaioXForm, { props: { numero: '5511999999999', ...props }, global: { stubs: { RouterLink } }, attachTo: document.body })

async function preencher(w, extra = {}) {
  const v = { nome: 'Ana Souza', insta: 'ana.tattoo', tipo: TIPOS[0], estilo: 'fineline', cidade: 'São Paulo/SP', dor: DORES[0], telefone: '(11) 99999-8888', ...extra }
  for (const [k, val] of Object.entries(v)) await w.find(`#rx-${k}`).setValue(val)
  await w.find('#rx-consentimento').setValue(extra.consentimento ?? true)
}

beforeEach(() => { window.dataLayer = []; document.body.innerHTML = '' })

describe('RaioXForm: caminho feliz (CF-08)', () => {
  it('todo campo tem rótulo associado', () => {
    const w = montar()
    for (const c of ['nome', 'insta', 'tipo', 'estilo', 'cidade', 'dor', 'telefone']) {
      expect(w.find(`label[for="rx-${c}"]`).exists()).toBe(true)
      expect(w.find(`#rx-${c}`).exists()).toBe(true)
    }
  })
  it('envio válido mostra os 3 passos, o prazo e o botão do WhatsApp', async () => {
    const w = montar()
    await preencher(w)
    await w.find('form').trigger('submit')
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(true)
    expect(w.findAll('[data-teste="sucesso"] ol li')).toHaveLength(3)
    expect(w.text()).toContain('3 dias úteis')
    const link = w.find('a[href^="https://wa.me/5511999999999?text="]')
    expect(link.exists()).toBe(true)
    expect(decodeURIComponent(link.attributes('href'))).toContain('@ana.tattoo')
  })
  it('registra enviar_raio_x no dataLayer', async () => {
    const w = montar({ origem: 'agenda-cheia-tatuador' })
    await preencher(w)
    await w.find('form').trigger('submit')
    expect(window.dataLayer).toContainEqual({ event: 'enviar_raio_x', origem: 'agenda-cheia-tatuador' })
  })
  it('iniciar_raio_x dispara uma vez, no primeiro campo editado', async () => {
    const w = montar()
    await w.find('#rx-nome').setValue('A')
    await w.find('#rx-nome').setValue('An')
    expect(window.dataLayer.filter((e) => e.event === 'iniciar_raio_x')).toHaveLength(1)
  })
  it('a origem do artigo vai na mensagem', async () => {
    const w = montar({ origem: 'agenda-cheia-tatuador' })
    await preencher(w)
    await w.find('form').trigger('submit')
    expect(decodeURIComponent(w.find('a[href^="https://wa.me"]').attributes('href'))).toContain('agenda-cheia-tatuador')
  })
})

describe('RaioXForm: caminhos infelizes (CI-01 a CI-06, CI-12)', () => {
  it('CI-01: vazio mostra erro por campo, marca aria-invalid e foca o primeiro', async () => {
    const w = montar()
    await w.find('form').trigger('submit')
    await w.vm.$nextTick()
    expect(w.find('#erro-nome').text()).toMatch(/nome/i)
    expect(w.find('#rx-nome').attributes('aria-invalid')).toBe('true')
    expect(w.find('#rx-nome').attributes('aria-describedby')).toContain('erro-nome')
    expect(document.activeElement.id).toBe('rx-nome')
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
  })
  it('CI-02: link do Instagram vira @usuario e é aceito', async () => {
    const w = montar()
    await preencher(w, { insta: 'https://www.instagram.com/ana.tattoo/' })
    await w.find('form').trigger('submit')
    expect(decodeURIComponent(w.find('a[href^="https://wa.me"]').attributes('href'))).toContain('@ana.tattoo')
  })
  it('CI-03: telefone sem DDD bloqueia e explica', async () => {
    const w = montar()
    await preencher(w, { telefone: '99999-8888' })
    await w.find('form').trigger('submit')
    expect(w.find('#erro-telefone').text()).toMatch(/DDD/)
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
  })
  it('CI-04: sem consentimento bloqueia e explica', async () => {
    const w = montar()
    await preencher(w, { consentimento: false })
    await w.find('form').trigger('submit')
    expect(w.find('#erro-consentimento').exists()).toBe(true)
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
  })
  it('CI-05: sem número oferece copiar a mensagem e o direct do Instagram', async () => {
    const w = montar({ numero: '' })
    await preencher(w)
    await w.find('form').trigger('submit')
    expect(w.find('a[href^="https://wa.me"]').exists()).toBe(false)
    expect(w.find('a[href="https://ig.me/m/mktnapele"]').exists()).toBe(true)
    expect(w.text()).toContain('Copiar mensagem')
    expect(w.find('[data-teste="mensagem"]').text()).toContain('Ana Souza')
  })
  it('CI-06: clipboard indisponível pede para copiar manualmente', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn().mockRejectedValue(new Error('x')) }, configurable: true })
    const w = montar({ numero: '' })
    await preencher(w)
    await w.find('form').trigger('submit')
    await w.find('[data-teste="copiar"]').trigger('click')
    await new Promise((r) => setTimeout(r))
    expect(w.text()).toMatch(/copie manualmente/i)
  })
  it('copiar com sucesso confirma', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn().mockResolvedValue() }, configurable: true })
    const w = montar({ numero: '' })
    await preencher(w)
    await w.find('form').trigger('submit')
    await w.find('[data-teste="copiar"]').trigger('click')
    await new Promise((r) => setTimeout(r))
    expect(w.text()).toContain('Mensagem copiada')
  })
  it('CI-12: envio duplo gera um só resultado e um só evento', async () => {
    const w = montar()
    await preencher(w)
    await w.find('form').trigger('submit')
    await w.find('form').trigger('submit')
    expect(w.findAll('[data-teste="sucesso"]')).toHaveLength(1)
    expect(window.dataLayer.filter((e) => e.event === 'enviar_raio_x')).toHaveLength(1)
  })
})
