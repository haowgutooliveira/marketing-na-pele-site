// Nova LP /raio-x (spec docs/specs/raio-x-nova-ui.md, CF-06 a CF-09, CI-04 e CI-05).
import { describe, it, expect, beforeEach } from 'vitest'
import { readFileSync } from 'node:fs'
import { abrir } from '../helpers.js'

beforeEach(() => {
  document.body.innerHTML = ''
  window.dataLayer = []
})
const texto = (w) => w.find('main').text()

describe('LP /raio-x nova', () => {
  it('CF-06: seções na ordem do fluxo, um só H1 e CTAs levando ao formulário', async () => {
    const w = await abrir('/raio-x')
    expect(w.findAll('h1')).toHaveLength(1)
    expect(w.find('h1').text()).toMatch(
      /O cliente que paga o que você vale já passou pelo seu perfil\. O que ele viu\?/,
    )
    const ids = w
      .findAll('main > section, main > div > section')
      .map((s) => s.attributes('data-secao'))
      .filter(Boolean)
    expect(ids).toEqual(['hero', 'dor', 'porque', 'recebe', 'como', 'para-quem', 'form', 'faq', 'final'])
    expect(w.find('[data-secao="hero"] a[href="#form-raiox"]').exists()).toBe(true)
    expect(w.find('[data-secao="porque"] a[href="#form-raiox"]').exists()).toBe(true)
    expect(w.find('[data-secao="final"] a[href="#form-raiox"]').exists()).toBe(true)
    expect(w.find('#form-raiox form').exists()).toBe(true)
  })
  it('CF-07: hero com 3 números e o celular escaneado, sem texto de achado', async () => {
    const w = await abrir('/raio-x')
    const hero = w.find('[data-secao="hero"]')
    expect(hero.findAll('.raiox-numeros li')).toHaveLength(3)
    expect(hero.text()).toMatch(/3 achados/)
    expect(hero.text()).toMatch(/20 min/)
    expect(hero.findAll('.celular-rx__achado')).toHaveLength(3)
    for (const t of hero.findAll('.celular-rx__tag')) expect(t.text()).toMatch(/^Achado 0\d$/)
  })
  it('CF-08: recebe (4 cards), como funciona (4 passos com tempo) e é/não é para você', async () => {
    const w = await abrir('/raio-x')
    expect(w.findAll('[data-secao="recebe"] .cards-entrega article')).toHaveLength(4)
    expect(w.findAll('[data-secao="como"] .passo__rotulo')).toHaveLength(4)
    expect(w.findAll('[data-secao="dor"] .cards-dor figure')).toHaveLength(4)
    expect(w.find('[data-secao="para-quem"] .lista-filtro--sim').exists()).toBe(true)
    expect(w.find('[data-secao="para-quem"] .lista-filtro--nao').exists()).toBe(true)
    expect(texto(w)).toMatch(/Postar mais não resolve/)
    expect(texto(w)).toMatch(/Hoje alguém viu o seu perfil e não mandou mensagem\./)
  })
  it('CF-09: cabeçalho reduzido com o logo da marca (LogoMarca), sem menu', async () => {
    const w = await abrir('/raio-x')
    expect(w.find('header .logo-marca img').exists()).toBe(true)
    expect(w.find('nav[aria-label="Principal"]').exists()).toBe(false)
  })
  it('CF-06: a barra do /raio-x leva direto ao formulário; /obrigado fica só com a logo', async () => {
    const w = await abrir('/raio-x')
    expect(w.find('header a.btn[href="#form-raiox"]').exists()).toBe(true)
    expect(w.find('#form-raiox form').exists()).toBe(true)
    const o = await abrir('/obrigado')
    expect(o.find('header a.btn').exists()).toBe(false)
  })
  it('CI-04: nenhuma copy proibida (método, promessa ou voz de equipe)', async () => {
    const t = texto(await abrir('/raio-x')).toLowerCase()
    for (const p of [
      'auditamos',
      'referências',
      'curtiu',
      'comentou',
      'salvou',
      'engajamento',
      'lotar',
      'nossa equipe',
    ])
      expect(t, p).not.toContain(p)
  })
  it('CI-05: varredura e pulso param com prefers-reduced-motion', () => {
    const css = readFileSync('src/assets/main.css', 'utf8')
    const bloco = css.match(/@media \(prefers-reduced-motion: reduce\) \{[^\n]*celular-rx__scan[^\n]*\}/)
    expect(bloco?.[0]).toMatch(/celular-rx__pino/)
    expect(bloco?.[0]).toMatch(/animation: none/)
  })
})
