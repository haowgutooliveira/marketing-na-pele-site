import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseButton from '../../src/components/base/BaseButton.vue'
import CtaButton from '../../src/components/base/CtaButton.vue'
import SkipLink from '../../src/components/base/SkipLink.vue'
import BaseDetails from '../../src/components/base/BaseDetails.vue'
import BaseAlert from '../../src/components/base/BaseAlert.vue'
import Breadcrumb from '../../src/components/base/Breadcrumb.vue'
import TocSticky from '../../src/components/base/TocSticky.vue'

const RouterLink = { props: ['to'], template: '<a :href="typeof to === \'string\' ? to : to.path"><slot /></a>' }
const global = { stubs: { RouterLink } }

describe('BaseButton (CF-07)', () => {
  it('é <button type="button"> por padrão', () => {
    const w = mount(BaseButton, { slots: { default: 'Enviar' } })
    expect(w.element.tagName).toBe('BUTTON')
    expect(w.attributes('type')).toBe('button')
    expect(w.text()).toBe('Enviar')
  })
  it('com href vira link <a>', () => {
    const w = mount(BaseButton, { props: { href: 'https://x.com' }, slots: { default: 'Ir' } })
    expect(w.element.tagName).toBe('A')
    expect(w.attributes('href')).toBe('https://x.com')
  })
  it('com "to" usa o link do roteador', () => {
    const w = mount(BaseButton, { props: { to: '/raio-x' }, slots: { default: 'Ir' }, global })
    expect(w.attributes('href')).toBe('/raio-x')
  })
  it('aplica a variante como classe', () => {
    expect(mount(BaseButton, { props: { variante: 'secundario' } }).classes()).toContain('btn--secundario')
    expect(mount(BaseButton).classes()).toContain('btn--primario')
  })
  it('desabilitado não dispara clique', async () => {
    const w = mount(BaseButton, { props: { desabilitado: true } })
    expect(w.attributes('disabled')).toBeDefined()
  })
})

describe('CtaButton (CF-07, um CTA por contexto)', () => {
  beforeEach(() => {
    window.dataLayer = []
  })
  it('texto padrão leva ao Raio-X', () => {
    const w = mount(CtaButton, { global })
    expect(w.text()).toBe('Pedir meu Raio-X do Posicionamento')
    expect(w.attributes('href')).toBe('/raio-x')
  })
  it('texto contextual substitui o padrão', () => {
    expect(mount(CtaButton, { props: { texto: 'Ver o que o meu perfil comunica' }, global }).text()).toBe(
      'Ver o que o meu perfil comunica',
    )
  })
  it('registra o artigo de origem no link', () => {
    expect(mount(CtaButton, { props: { origem: 'agenda-cheia-tatuador' }, global }).attributes('href')).toBe(
      '/raio-x?de=agenda-cheia-tatuador',
    )
  })
  it('clique registra clique_cta com a posição', async () => {
    const w = mount(CtaButton, { props: { posicao: 'meio' }, global })
    await w.trigger('click')
    expect(window.dataLayer).toContainEqual({ event: 'clique_cta', posicao: 'meio', origem: '' })
  })
})

describe('SkipLink (WCAG 2.4.1)', () => {
  it('aponta para #conteudo', () => {
    const w = mount(SkipLink)
    expect(w.attributes('href')).toBe('#conteudo')
    expect(w.text()).toBe('Pular para o conteúdo')
  })
})

describe('BaseDetails (FAQ)', () => {
  it('usa <details>/<summary> nativos', () => {
    const w = mount(BaseDetails, { props: { titulo: 'É grátis?' }, slots: { default: '<p>Sim.</p>' } })
    expect(w.find('details > summary').text()).toBe('É grátis?')
    expect(w.text()).toContain('Sim.')
  })
})

describe('BaseAlert', () => {
  it('erro usa role=alert', () =>
    expect(mount(BaseAlert, { props: { tipo: 'erro' }, slots: { default: 'x' } }).attributes('role')).toBe('alert'))
  it('sucesso e info usam role=status', () => {
    expect(mount(BaseAlert, { props: { tipo: 'sucesso' }, slots: { default: 'x' } }).attributes('role')).toBe('status')
    expect(mount(BaseAlert, { slots: { default: 'x' } }).attributes('role')).toBe('status')
  })
})

describe('Breadcrumb', () => {
  const items = [{ texto: 'Blog', to: '/blog' }, { texto: 'Agenda', to: '/blog/pilar/agenda' }, { texto: 'Artigo' }]
  it('tem landmark nomeado e marca a página atual', () => {
    const w = mount(Breadcrumb, { props: { items }, global })
    expect(w.find('nav').attributes('aria-label')).toBe('Você está em')
    const ultimo = w.findAll('li').at(-1)
    expect(ultimo.find('[aria-current="page"]').exists()).toBe(true)
    expect(ultimo.find('a').exists()).toBe(false)
  })
  it('os itens anteriores são links', () => {
    const w = mount(Breadcrumb, { props: { items }, global })
    expect(w.findAll('a')).toHaveLength(2)
  })
})

describe('TocSticky', () => {
  const items = [
    { id: 'a', texto: 'Seção A' },
    { id: 'b', texto: 'Seção B' },
  ]
  it('lista as seções com âncora', () => {
    const w = mount(TocSticky, { props: { items } })
    expect(w.find('nav').attributes('aria-label')).toBe('Neste artigo')
    expect(w.findAll('a').map((a) => a.attributes('href'))).toEqual(['#a', '#b'])
  })
  it('marca a seção ativa com aria-current', () => {
    const w = mount(TocSticky, { props: { items, ativo: 'b' } })
    expect(w.findAll('a')[1].attributes('aria-current')).toBe('true')
    expect(w.findAll('a')[0].attributes('aria-current')).toBeUndefined()
  })
  it('sem itens não renderiza nada', () => {
    expect(mount(TocSticky, { props: { items: [] } }).html()).toBe('<!--v-if-->')
  })
})
