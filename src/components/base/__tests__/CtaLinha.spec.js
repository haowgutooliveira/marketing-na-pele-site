import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import axe from 'axe-core'

vi.mock('../../../lib/tracking.js', () => ({ track: vi.fn() }))
import { track } from '../../../lib/tracking.js'
import CtaLinha from '../CtaLinha.vue'

const RouterLink = { props: ['to'], template: '<a :href="to"><slot /></a>' }
const global = { stubs: { RouterLink } }
const montar = (props = {}) => mount(CtaLinha, { props, global, attachTo: document.body })

afterEach(() => {
  vi.clearAllMocks()
  document.body.innerHTML = ''
})

describe('CtaLinha (CF-05, CTA discreto em uma linha)', () => {
  it('sem props mostra a frase e o link padrão, levando ao Raio-X', () => {
    const w = montar()
    expect(w.find('.cta-linha__frase').text()).toBe('Prefere que a gente olhe o seu perfil?')
    const a = w.find('a')
    expect(a.text()).toBe('Pedir o Raio-X do Posicionamento gratuito')
    expect(a.attributes('href')).toBe('/raio-x')
  })
  it('frase e texto do link substituem os padrões', () => {
    const w = montar({ frase: 'Quer ver no seu perfil?', texto: 'Pedir agora' })
    expect(w.find('.cta-linha__frase').text()).toBe('Quer ver no seu perfil?')
    expect(w.find('a').text()).toBe('Pedir agora')
  })
  it('registra o artigo de origem no link (?de=)', () => {
    expect(montar({ origem: 'agenda-cheia-tatuador' }).find('a').attributes('href')).toBe(
      '/raio-x?de=agenda-cheia-tatuador',
    )
  })
  it('clique dispara clique_cta com a posição e a origem', async () => {
    const w = montar({ posicao: 'topo-artigo', origem: 'agenda-cheia-tatuador' })
    await w.find('a').trigger('click')
    expect(track).toHaveBeenCalledWith('clique_cta', { posicao: 'topo-artigo', origem: 'agenda-cheia-tatuador' })
  })
  it('frase vazia não renderiza o span da frase (só o link)', () => {
    const w = montar({ frase: '' })
    expect(w.find('.cta-linha__frase').exists()).toBe(false)
    expect(w.find('a').exists()).toBe(true)
  })
  it('passa no axe', async () => {
    montar({ origem: 'x' })
    const res = await axe.run(document.body, {
      rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
    })
    expect(res.violations.map((v) => v.id)).toEqual([])
  })
})
