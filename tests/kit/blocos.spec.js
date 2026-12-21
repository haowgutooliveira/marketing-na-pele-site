import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import ConsentBanner from '../../src/components/base/ConsentBanner.vue'
import ArticleCard from '../../src/components/base/ArticleCard.vue'
import AuthorBox from '../../src/components/base/AuthorBox.vue'

const RouterLink = { props: ['to'], template: '<a :href="to"><slot /></a>' }
const global = { stubs: { RouterLink } }

describe('ConsentBanner (CI-09)', () => {
  beforeEach(() => localStorage.clear())
  it('aparece quando ainda não há escolha, com Aceitar e Recusar de mesmo peso', async () => {
    const w = mount(ConsentBanner)
    await w.vm.$nextTick()
    const botoes = w.findAll('button')
    expect(botoes.map((b) => b.text())).toEqual(['Recusar', 'Aceitar'])
    expect(botoes[0].classes()).toEqual(botoes[1].classes())
  })
  it('recusar salva, emite e some', async () => {
    const w = mount(ConsentBanner)
    await w.vm.$nextTick()
    await w.findAll('button')[0].trigger('click')
    expect(localStorage.getItem('mnp_consent')).toBe('recusado')
    expect(w.emitted('escolha')[0]).toEqual(['recusado'])
    expect(w.find('[role="dialog"]').exists()).toBe(false)
  })
  it('aceitar salva e emite', async () => {
    const w = mount(ConsentBanner)
    await w.vm.$nextTick()
    await w.findAll('button')[1].trigger('click')
    expect(localStorage.getItem('mnp_consent')).toBe('aceito')
    expect(w.emitted('escolha')[0]).toEqual(['aceito'])
  })
  it('não aparece quando já existe escolha', async () => {
    localStorage.setItem('mnp_consent', 'aceito')
    const w = mount(ConsentBanner)
    await w.vm.$nextTick()
    expect(w.find('[role="dialog"]').exists()).toBe(false)
  })
})

describe('ArticleCard', () => {
  const artigo = {
    slug: 'agenda-cheia-tatuador',
    titulo: 'Agenda cheia',
    resumo: 'Resumo.',
    pilar: 'agenda',
    minutos: 6,
  }
  it('linka para o artigo e mostra pilar e tempo de leitura', () => {
    const w = mount(ArticleCard, { props: { artigo }, global })
    expect(w.find('a').attributes('href')).toBe('/blog/agenda-cheia-tatuador')
    expect(w.text()).toContain('Agenda cheia e previsível')
    expect(w.text()).toContain('6 min de leitura')
    expect(w.text()).toContain('Resumo.')
  })
  it('o título é o texto do link (um alvo só)', () => {
    const w = mount(ArticleCard, { props: { artigo }, global })
    expect(w.findAll('a')).toHaveLength(1)
    expect(w.find('h3 a').exists()).toBe(true)
  })
})

describe('AuthorBox', () => {
  it('identifica o autor, sem link para a página Sobre (removida)', () => {
    const w = mount(AuthorBox, { global })
    expect(w.text()).toContain('Guto Oliveira')
    expect(w.find('a').exists()).toBe(false)
  })
  it('bio sem "Agenda cheia", com agenda previsível e cliente certo (Fase 2, F2-CF-05)', () => {
    const t = mount(AuthorBox, { global }).text()
    expect(t).not.toMatch(/agenda cheia/i)
    expect(t).toContain('agenda previsível com o cliente certo')
  })
})
