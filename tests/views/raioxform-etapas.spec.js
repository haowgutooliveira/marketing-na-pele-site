// Formulário do Raio-X em 3 etapas (spec docs/specs/raio-x-nova-ui.md, CF-03 a CF-05, CI-01 e CI-02).
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import RaioXForm from '../../src/components/RaioXForm.vue'
import { TIPOS } from '../../src/lib/raioxForm.js'

const RouterLink = { props: ['to'], template: '<a :href="to"><slot /></a>' }
const montar = () =>
  mount(RaioXForm, {
    props: { numero: '5511999999999', supabase: null, places: null },
    global: { stubs: { RouterLink } },
    attachTo: document.body,
  })
const visivel = (w, sel) => w.find(sel).element.closest('fieldset').style.display !== 'none'
const continuar = (w) => w.find('[data-teste="continuar"]').trigger('click')

async function etapa1(w) {
  await w.find('#rx-nome').setValue('Ana Souza')
  await w.find('#rx-insta').setValue('ana.tattoo')
  await w.find('#rx-tipo').setValue(TIPOS[0])
  await w.find('#rx-estilo').setValue('fineline')
}

beforeEach(() => {
  window.dataLayer = []
})
afterEach(() => {
  document.body.innerHTML = ''
})

describe('RaioXForm em etapas', () => {
  it('CF-03: abre na etapa 1 com a barra "Etapa 1 de 3" e esconde as etapas 2 e 3', () => {
    const w = montar()
    expect(w.find('[role="progressbar"]').attributes('aria-valuenow')).toBe('1')
    expect(w.text()).toContain('Etapa 1 de 3')
    expect(visivel(w, '#rx-nome')).toBe(true)
    expect(visivel(w, '#rx-cidade')).toBe(false)
    expect(visivel(w, '#rx-telefone')).toBe(false)
  })
  it('CF-04: Continuar com a etapa válida avança; Voltar retorna sem perder dados', async () => {
    const w = montar()
    await etapa1(w)
    await continuar(w)
    expect(w.text()).toContain('Etapa 2 de 3')
    expect(visivel(w, '#rx-cidade')).toBe(true)
    expect(visivel(w, '#rx-nome')).toBe(false)
    await w.find('[data-teste="voltar"]').trigger('click')
    expect(w.text()).toContain('Etapa 1 de 3')
    expect(w.find('#rx-nome').element.value).toBe('Ana Souza')
  })
  it('CF-05: o botão de envio só aparece na etapa 3 (fica no DOM, escondido, para o Enter enviar)', async () => {
    const w = montar()
    expect(w.find('button[type="submit"]').isVisible()).toBe(false)
    expect(w.find('[data-teste="voltar"]').exists()).toBe(false)
    await etapa1(w)
    await continuar(w)
    expect(w.find('button[type="submit"]').isVisible()).toBe(false)
    w.vm.irPara(3)
    await w.vm.$nextTick()
    expect(w.find('button[type="submit"]').isVisible()).toBe(true)
    expect(w.find('button[type="submit"]').text()).toMatch(/Quero meu Raio-X/)
    expect(w.find('[data-teste="continuar"]').exists()).toBe(false)
  })
  it('CI-01: Continuar com a etapa inválida não avança, mostra só os erros dela e foca o 1º', async () => {
    const w = montar()
    await w.find('#rx-nome').setValue('Ana Souza')
    await continuar(w)
    await w.vm.$nextTick()
    expect(w.text()).toContain('Etapa 1 de 3')
    expect(w.find('#erro-insta').exists()).toBe(true)
    expect(w.find('#erro-cidade').exists()).toBe(false)
    expect(w.find('#erro-telefone').exists()).toBe(false)
    expect(document.activeElement.id).toBe('rx-insta')
  })
  it('CI-02: submit com erro numa etapa anterior leva à etapa do 1º erro e foca o campo', async () => {
    const w = montar()
    await etapa1(w)
    await continuar(w)
    w.vm.irPara(3)
    await w.vm.$nextTick()
    await w.find('form').trigger('submit')
    await w.vm.$nextTick()
    expect(w.text()).toContain('Etapa 2 de 3')
    expect(document.activeElement.id).toBe('rx-cidade')
  })
})
