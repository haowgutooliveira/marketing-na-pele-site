import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ModuloImagem from '../ModuloImagem.vue'

const imagem = { src: '/fotos/06.jpg', alt: 'Braço com tatuagem oriental' }
const montar = (props) => mount(ModuloImagem, { props: { imagem, ...props } })

describe('ModuloImagem (CF-09)', () => {
  it('é uma <figure> com a foto em BaseImagem, lazy e com alt informado', () => {
    const w = montar()
    expect(w.find('figure').exists()).toBe(true)
    const img = w.find('figure picture img')
    expect(img.attributes('alt')).toBe(imagem.alt)
    expect(img.attributes('loading')).toBe('lazy')
    expect(img.attributes('width')).toBeTruthy()
    expect(img.attributes('height')).toBeTruthy()
  })
  it('sem legenda não renderiza figcaption', () => {
    expect(montar().find('figcaption').exists()).toBe(false)
  })
  it('legenda vazia ou só espaços também não renderiza figcaption', () => {
    expect(montar({ legenda: '   ' }).find('figcaption').exists()).toBe(false)
  })
  it('com legenda renderiza figcaption com o texto, escapado', () => {
    const w = montar({ legenda: 'Foto do estúdio <b>x</b>' })
    const cap = w.find('figure figcaption')
    expect(cap.text()).toBe('Foto do estúdio <b>x</b>')
    expect(cap.find('b').exists()).toBe(false)
  })
  it('imagem decorativa sai com alt vazio', () => {
    const img = montar({ imagem: { src: '/fotos/06.jpg', decorativa: true } }).find('img')
    expect(img.attributes('alt')).toBe('')
  })
  it('a foto ocupa a largura do container (sizes)', () => {
    expect(montar().find('source').attributes('sizes')).toBe('(min-width: 1240px) 1240px, 100vw')
  })
})

describe('ModuloImagem — props inválidas (CI-04)', () => {
  it('imagem sem src, ou sem alt e sem decorativa, é recusada', () => {
    const v = ModuloImagem.props.imagem.validator
    expect(v({})).toBe(false)
    expect(v({ src: '/fotos/06.jpg', alt: '' })).toBe(false)
    expect(v({ src: '/fotos/06.jpg', alt: 'x' })).toBe(true)
  })
})
