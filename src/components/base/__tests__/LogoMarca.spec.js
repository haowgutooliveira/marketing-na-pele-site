import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { readFileSync } from 'node:fs'
import LogoMarca from '../LogoMarca.vue'
import SiteHeader from '../../SiteHeader.vue'
import SiteFooter from '../../SiteFooter.vue'

const css = readFileSync('src/assets/main.css', 'utf8')

describe('LogoMarca', () => {
  it('renderiza o ícone decorativo e o nome da marca', () => {
    const w = mount(LogoMarca)
    expect(w.find('img').attributes('alt')).toBe('')
    expect(w.find('.logo-marca__nome').text()).toBe('Marketing na Pele')
  })
  it('as proporções vivem numa só regra, em em: ícone, espaço e texto escalam juntos', () => {
    expect(css).toMatch(/\.logo-marca \{[^}]*gap: [\d.]+em[^}]*\}/)
    expect(css).toMatch(/\.logo-marca img \{[^}]*height: [\d.]+em/)
    expect(css).toMatch(/\.logo-marca \{[^}]*font: 500 [^}]*var\(--marca\)/)
  })
  it('cabeçalho e rodapé usam o mesmo componente, sem regras próprias de tamanho', () => {
    expect(
      mount(SiteHeader, { global: { stubs: { RouterLink: { template: '<a><slot /></a>' }, CtaButton: true } } })
        .findComponent(LogoMarca)
        .exists(),
    ).toBe(true)
    expect(
      mount(SiteFooter, { global: { stubs: { RouterLink: { template: '<a><slot /></a>' } } } })
        .findComponent(LogoMarca)
        .exists(),
    ).toBe(true)
    expect(css).not.toMatch(/\.marca img/)
    expect(css).not.toMatch(/\.rodape__logo \{[^}]*(font|gap)/)
    expect(css).not.toMatch(/\.rodape img \{[^}]*height/)
  })
})
