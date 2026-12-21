// Componentes do kit para a nova UI do blog (spec docs/specs/blog-nova-ui.md, CF-01 a CF-03, CI-01).
import { describe, it, expect, afterEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createRouter, createMemoryHistory } from 'vue-router'
import axe from 'axe-core'
import EscolhaTema from '../EscolhaTema.vue'
import BarraLeitura from '../BarraLeitura.vue'
import ArticleCard from '../ArticleCard.vue'
import BannerCta from '../BannerCta.vue'
import Breadcrumb from '../Breadcrumb.vue'
import TocSticky from '../TocSticky.vue'
import SecaoLinhaPassos from '../../secoes/SecaoLinhaPassos.vue'

const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: '/:p(.*)*', component: { template: '<i/>' } }],
})
const montar = (C, props) => mount(C, { props, attachTo: document.body, global: { plugins: [router] } })
const semViolacoes = async (w) => {
  const r = await axe.run(w.element, { rules: { region: { enabled: false } } })
  expect(r.violations.map((v) => v.id)).toEqual([])
}

afterEach(() => {
  document.body.innerHTML = ''
  vi.unstubAllGlobals()
})

describe('EscolhaTema (CF-01)', () => {
  const itens = [
    { frase: 'Ver todos os artigos', tema: 'Todos', info: '7 artigos', para: '/blog', atual: true },
    {
      frase: 'Mês cheio, mês vazio.',
      tema: 'Agenda cheia e previsível',
      info: '3 artigos',
      para: '/blog/pilar/agenda',
    },
  ]
  it('um link por item, com frase, tema e info', () => {
    const w = montar(EscolhaTema, { rotulo: 'Escolher pela dor', itens })
    const links = w.findAll('a')
    expect(links.map((a) => a.attributes('href'))).toEqual(['/blog', '/blog/pilar/agenda'])
    expect(links[1].text()).toContain('Mês cheio, mês vazio.')
    expect(links[1].text()).toContain('Agenda cheia e previsível · 3 artigos')
    expect(w.find('nav').attributes('aria-label')).toBe('Escolher pela dor')
  })
  it('aria-current="page" só no item atual', () => {
    const w = montar(EscolhaTema, { rotulo: 'X', itens })
    expect(w.findAll('a').map((a) => a.attributes('aria-current'))).toEqual(['page', undefined])
  })
  it('lista vazia não renderiza nada', () => {
    const w = montar(EscolhaTema, { rotulo: 'X', itens: [] })
    expect(w.find('nav').exists()).toBe(false)
  })
  it('sem violações de acessibilidade', async () => {
    await semViolacoes(montar(EscolhaTema, { rotulo: 'X', itens }))
  })
})

describe('BarraLeitura (CF-02)', () => {
  it('progressbar com aria-valuenow e o texto "Você leu N%"', () => {
    const w = montar(BarraLeitura, { valor: 35 })
    const b = w.find('[role="progressbar"]')
    expect(b.attributes('aria-valuenow')).toBe('35')
    expect(b.attributes('aria-label')).toBe('Progresso de leitura')
    expect(w.text()).toContain('Você leu 35%')
  })
  it('limita valores fora de 0 a 100 e arredonda', () => {
    expect(montar(BarraLeitura, { valor: 140 }).text()).toContain('100%')
    expect(montar(BarraLeitura, { valor: -5 }).text()).toContain('0%')
    expect(montar(BarraLeitura, { valor: 33.6 }).text()).toContain('34%')
  })
  it('sem violações de acessibilidade', async () => {
    await semViolacoes(montar(BarraLeitura, { valor: 10 }))
  })
})

describe('Extensões do kit (CF-03)', () => {
  const artigo = { slug: 'a', titulo: 'Título', resumo: 'Resumo', pilar: 'agenda', minutos: 5 }
  it('ArticleCard: selo só quando informado', () => {
    expect(montar(ArticleCard, { artigo }).find('.card-artigo__selo').exists()).toBe(false)
    expect(montar(ArticleCard, { artigo, selo: 'Mais recente' }).find('.card-artigo__selo').text()).toBe('Mais recente')
  })
  it('BannerCta: rótulo e itens só quando informados', () => {
    const sem = montar(BannerCta, { titulo: 'T', foto: '/f.jpg' })
    expect(sem.find('.banner-cta__itens').exists()).toBe(false)
    expect(sem.find('.rotulo').exists()).toBe(false)
    const com = montar(BannerCta, { titulo: 'T', foto: '/f.jpg', rotulo: 'Pausa rápida', itens: ['A', 'B'] })
    expect(com.find('.rotulo').text()).toBe('Pausa rápida')
    expect(com.findAll('.banner-cta__itens li').map((l) => l.text())).toEqual(['A', 'B'])
  })
  it('Breadcrumb: o último item com `to` vira link; sem `to`, fica como página atual', () => {
    const w = montar(Breadcrumb, {
      items: [
        { texto: 'Blog', to: '/blog' },
        { texto: 'Agenda', to: '/blog/pilar/agenda' },
      ],
    })
    expect(w.findAll('a').map((a) => a.attributes('href'))).toEqual(['/blog', '/blog/pilar/agenda'])
    expect(w.find('[aria-current]').exists()).toBe(false)
    const v = montar(Breadcrumb, { items: [{ texto: 'Blog', to: '/blog' }, { texto: 'Artigo' }] })
    expect(v.find('span[aria-current="page"]').text()).toBe('Artigo')
  })
  it('SecaoLinhaPassos: botão só com `cta`, levando ao Raio-X com a origem', () => {
    const passos = [{ rotulo: 'r', titulo: 't', texto: 'x', aqui: true }]
    expect(montar(SecaoLinhaPassos, { titulo: 'T', passos }).find('a').exists()).toBe(false)
    const w = montar(SecaoLinhaPassos, {
      titulo: 'T',
      passos,
      cta: { texto: 'Ver o meu perfil', posicao: 'fim', origem: 'meu-artigo' },
    })
    expect(w.find('a.btn--primario').attributes('href')).toBe('/raio-x?de=meu-artigo')
    expect(w.find('a.btn--primario').text()).toBe('Ver o meu perfil')
  })
})

describe('TocSticky no celular (CI-01)', () => {
  const items = [{ id: 'a', texto: 'A' }]
  it('sem matchMedia (pré-render) o sumário fica aberto', async () => {
    vi.stubGlobal('matchMedia', undefined)
    const w = montar(TocSticky, { items })
    await nextTick()
    expect(w.find('details').attributes('open')).toBeDefined()
  })
  it('em tela estreita o sumário recolhe depois do mount', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }))
    const w = montar(TocSticky, { items })
    await nextTick()
    expect(w.find('details').attributes('open')).toBeUndefined()
  })
  it('no desktop continua aberto', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    const w = montar(TocSticky, { items })
    await nextTick()
    expect(w.find('details').attributes('open')).toBeDefined()
  })
})
