// Menu hambúrguer no celular (spec docs/specs/menu-mobile-hamburguer.md, CF-01 a CF-04, CI-01 e CI-02).
import { describe, it, expect, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createSSRApp, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createRouter, createMemoryHistory } from 'vue-router'
import axe from 'axe-core'
import SiteHeader from '../SiteHeader.vue'

const rotas = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:p(.*)*', component: { template: '<i/>' } }],
  })
const montar = async (props = {}, router = rotas()) => {
  router.push('/')
  await router.isReady()
  const w = mount(SiteHeader, { props, attachTo: document.body, global: { plugins: [router] } })
  await nextTick()
  return { w, router }
}
const botao = (w) => w.find('button[aria-controls]')

afterEach(() => {
  document.body.innerHTML = ''
})

describe('SiteHeader no pré-render (CF-01)', () => {
  it('sem botão; links e CTA visíveis, como antes', async () => {
    const router = rotas()
    router.push('/')
    await router.isReady()
    const html = await renderToString(createSSRApp(SiteHeader).use(router))
    expect(html).not.toContain('<button')
    expect(html).not.toContain('cab--menu')
    expect(html).toContain('aria-label="Principal"')
    for (const t of ['Método', 'Diagnóstico', 'Blog', 'Pedir Raio-X']) expect(html).toContain(t)
  })
})

describe('SiteHeader depois do mount (CF-02, CF-03)', () => {
  it('botão "Menu" fechado, ligado ao painel que tem o nav e o CTA', async () => {
    const { w } = await montar()
    expect(w.find('header').classes()).toContain('cab--menu')
    const b = botao(w)
    expect(b.attributes('aria-label')).toBe('Menu')
    expect(b.attributes('aria-expanded')).toBe('false')
    const painel = w.find(`#${b.attributes('aria-controls')}`)
    expect(
      painel
        .find('nav[aria-label="Principal"]')
        .findAll('a')
        .map((a) => a.text()),
    ).toEqual(['Método', 'Diagnóstico', 'Blog'])
    expect(painel.find('a.btn').text()).toContain('Pedir Raio-X')
    expect(w.find('header').classes()).not.toContain('cab--aberto')
  })
  it('o botão abre e fecha o painel', async () => {
    const { w } = await montar()
    await botao(w).trigger('click')
    expect(botao(w).attributes('aria-expanded')).toBe('true')
    expect(w.find('header').classes()).toContain('cab--aberto')
    await botao(w).trigger('click')
    expect(botao(w).attributes('aria-expanded')).toBe('false')
    expect(w.find('header').classes()).not.toContain('cab--aberto')
  })
})

describe('SiteHeader fecha o painel (CF-04)', () => {
  it('com Esc, devolvendo o foco ao botão', async () => {
    const { w } = await montar()
    await botao(w).trigger('click')
    await w.find('header').trigger('keydown', { key: 'Escape' })
    expect(w.find('header').classes()).not.toContain('cab--aberto')
    expect(document.activeElement).toBe(botao(w).element)
  })
  it('ao clicar num link', async () => {
    const { w } = await montar()
    await botao(w).trigger('click')
    await w.find('nav a').trigger('click')
    expect(botao(w).attributes('aria-expanded')).toBe('false')
  })
  it('ao trocar de rota', async () => {
    const { w, router } = await montar()
    await botao(w).trigger('click')
    await router.push('/blog')
    await flushPromises()
    expect(botao(w).attributes('aria-expanded')).toBe('false')
  })
})

describe('SiteHeader reduzido (CI-01)', () => {
  it('sem botão, sem menu e sem CTA', async () => {
    const { w } = await montar({ reduzido: true })
    expect(w.find('button').exists()).toBe(false)
    expect(w.find('nav').exists()).toBe(false)
    expect(w.find('header').classes()).not.toContain('cab--menu')
  })
})

describe('SiteHeader do /raio-x: CTA fixo para o formulário (CF-06, CI-03)', () => {
  it('reduzido com `ctaForm`: logo e um botão que leva ao formulário, sem menu', async () => {
    window.dataLayer = []
    const { w } = await montar({ reduzido: true, ctaForm: '#form-raiox' })
    const links = w.findAll('header a.btn')
    expect(links).toHaveLength(1)
    expect(links[0].attributes('href')).toBe('#form-raiox')
    expect(links[0].text()).toContain('Pedir Raio-X')
    expect(w.find('nav').exists()).toBe(false)
    expect(w.find('button').exists()).toBe(false)
    await links[0].trigger('click')
    expect(window.dataLayer).toContainEqual({ event: 'clique_cta', posicao: 'topo-form', origem: '' })
  })
  it('reduzido sem `ctaForm` (ex.: /obrigado) continua só com a logo', async () => {
    const { w } = await montar({ reduzido: true })
    expect(w.findAll('header a.btn')).toHaveLength(0)
  })
  it('cabeçalho completo ignora `ctaForm` (o CTA é o do painel, para /raio-x)', async () => {
    const { w } = await montar({ ctaForm: '#form-raiox' })
    expect(w.findAll('header a.btn').map((a) => a.attributes('href'))).toEqual(['/raio-x'])
  })
})

describe('SiteHeader acessível (CI-02)', () => {
  for (const aberto of [false, true]) {
    it(`sem violações com o menu ${aberto ? 'aberto' : 'fechado'}`, async () => {
      const { w } = await montar()
      if (aberto) await botao(w).trigger('click')
      const r = await axe.run(w.element, { rules: { region: { enabled: false } } })
      expect(r.violations.map((v) => v.id)).toEqual([])
    })
  }
})
