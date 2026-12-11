import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ModuloTextoImagem from '../ModuloTextoImagem.vue'

const imagem = { src: '/fotos/06.jpg', alt: 'Braço com tatuagem oriental' }
const montar = (props) =>
  mount(ModuloTextoImagem, { props: { titulo: 'Quem somos', texto: 'Um **estúdio** de dados.', imagem, ...props } })

describe('ModuloTextoImagem (CF-08)', () => {
  it('é uma <section> nomeada pelo título em H2', () => {
    const w = montar()
    expect(w.element.tagName).toBe('SECTION')
    expect(w.attributes('aria-labelledby')).toBe(w.find('h2').attributes('id'))
    expect(w.find('h2').text()).toBe('Quem somos')
  })
  it('o texto é markdown seguro', () => {
    const w = montar({ texto: '**forte** <script>x</script>' })
    expect(w.find('.corpo strong').text()).toBe('forte')
    expect(w.find('.corpo script').exists()).toBe(false)
  })
  it('a imagem é BaseImagem com lazy load (não é a do topo) e alt informado', () => {
    const img = montar().find('picture img')
    expect(img.attributes('alt')).toBe(imagem.alt)
    expect(img.attributes('loading')).toBe('lazy')
  })
  it('a imagem ocupa metade da tela no desktop (sizes)', () => {
    expect(montar().find('source').attributes('sizes')).toBe('(min-width: 900px) 50vw, 100vw')
  })
  it('lado padrão é direita', () => {
    expect(montar().classes()).toContain('modulo-texto-imagem--direita')
  })
  it('lado esquerda muda a classe (ordem visual)', () => {
    const w = montar({ lado: 'esquerda' })
    expect(w.classes()).toContain('modulo-texto-imagem--esquerda')
    expect(w.classes()).not.toContain('modulo-texto-imagem--direita')
  })
  it('nos dois lados o DOM mantém texto antes da imagem (ordem de leitura)', () => {
    for (const lado of ['esquerda', 'direita']) {
      const filhos = [...montar({ lado }).find('.modulo-texto-imagem__in').element.children]
      expect(filhos.map((el) => el.className)).toEqual(['modulo-texto-imagem__texto', 'modulo-texto-imagem__foto'])
    }
  })
  it('a inversão visual é feita só no CSS (order), não no DOM', async () => {
    const { readFileSync } = await import('node:fs')
    const css = readFileSync('src/assets/main.css', 'utf-8')
    expect(css).toMatch(/\.modulo-texto-imagem--esquerda \.modulo-texto-imagem__foto \{[^}]*order: -1/)
  })
})

// Monta com props inválidas sem poluir a saída com o aviso do Vue (o aviso é o comportamento esperado).
const silenciar = (fn) => {
  const original = console.warn
  console.warn = () => {}
  try {
    return fn()
  } finally {
    console.warn = original
  }
}

describe('ModuloTextoImagem — props inválidas (CI-04)', () => {
  it('lado fora do enum é recusado', () => {
    expect(ModuloTextoImagem.props.lado.validator('centro')).toBe(false)
    expect(ModuloTextoImagem.props.lado.validator('esquerda')).toBe(true)
  })
  it('titulo vazio e imagem sem alt/decorativa são recusados', () => {
    expect(ModuloTextoImagem.props.titulo.validator('')).toBe(false)
    expect(ModuloTextoImagem.props.imagem.validator({ src: '/fotos/06.jpg' })).toBe(false)
  })
  it('com titulo vazio não renderiza heading vazio nem aria-labelledby órfão', () => {
    const w = silenciar(() => montar({ titulo: ' ' }))
    expect(w.find('h2').exists()).toBe(false)
    expect(w.attributes('aria-labelledby')).toBeUndefined()
  })
  it('link opcional (como no TextImage do template) vira botão secundário interno abaixo do texto (CF-18)', () => {
    const RouterLink = { props: ['to'], template: '<a :href="to"><slot /></a>' }
    const w = mount(ModuloTextoImagem, {
      props: { titulo: 'Passos', texto: 'Texto.', imagem, link: { texto: 'Entender o método', para: '/metodo' } },
      global: { stubs: { RouterLink } },
    })
    const a = w.find('.modulo-texto-imagem__texto a.btn--secundario')
    expect(a.attributes('href')).toBe('/metodo')
    expect(a.text()).toBe('Entender o método')
  })
  it('sem link não há botão', () => {
    expect(montar().find('.btn').exists()).toBe(false)
  })
})
