// Nova UI da /diagnostico (spec docs/specs/diagnostico-nova-ui.md, CF-01 a CF-06 e CI-01 a CI-02).
import { describe, it, expect, beforeEach } from 'vitest'
import axe from 'axe-core'
import { abrir } from '../helpers.js'
import { negocio } from '../../src/data/negocio.js'
import { validarPagina } from '../../src/lib/paginas.js'

beforeEach(() => {
  document.body.innerHTML = ''
  window.dataLayer = []
})

// SecaoFaq não ganha classe nova (o golden dela em outras páginas não muda): achada pelo conteúdo
const CHAVES = ['hero', 'duvidas', 'caminho', 'paraquem', 'prazo', 'faq', 'final']
const chave = (s) => {
  if (s.classList.contains('modulo-stage')) return 'hero'
  if (s.classList.contains('secao-duvidas')) return 'duvidas'
  if (s.classList.contains('secao-linha-passos')) return 'caminho'
  if (s.classList.contains('secao-para-quem')) return 'paraquem'
  if (s.classList.contains('secao-fases')) return 'prazo'
  if (s.querySelector('details')) return 'faq'
  if (s.classList.contains('cta-final')) return 'final'
  return s.className
}
const secoes = () => [...document.querySelectorAll('main section')].filter((s) => !s.parentElement.closest('section'))
const secao = (w, k) => {
  const el = secoes().find((s) => chave(s) === k)
  return w.findAll('main section').find((s) => s.element === el)
}

describe('/diagnostico nova', () => {
  it('seções na ordem do fluxo e um só H1', async () => {
    const w = await abrir('/diagnostico')
    expect(secoes().map(chave)).toEqual(CHAVES)
    expect(w.findAll('h1')).toHaveLength(1)
  })

  it('CF-01: hero com H1 de hoje, CTA ao Raio-X, link das dúvidas, selos e o documento do plano', async () => {
    const w = await abrir('/diagnostico')
    const hero = secao(w, 'hero')
    expect(hero.find('h1').text().replace(/\s+/g, ' ')).toBe(
      'Pare de adivinhar o que postar. Veja o que o seu cliente ideal já provou que quer.',
    )
    expect(hero.find('h1 .traco').text()).toBe('já provou que quer.')
    expect(hero.find('.lead').text()).toContain('plano de posicionamento e de conteúdo, por escrito')
    const cta = hero.find('a.btn--primario')
    expect(cta.text()).toBe('Começar pelo Raio-X do Posicionamento')
    expect(cta.attributes('href')).toBe('/raio-x')
    const link = hero.find('a.btn--secundario')
    expect(link.text()).toBe('Ver para que serve o plano')
    expect(link.attributes('href')).toBe('/diagnostico#duvidas')
    expect(hero.text()).toContain(negocio.prazoDiagnostico)
    expect(hero.text()).toContain('O plano é seu')
    const doc = hero.find('.documento-plano')
    expect(doc.text()).toContain('Entrega em 10 dias úteis')
    expect(doc.findAll('ol li').map((l) => l.find('b').text())).toEqual(['01', '02', '03', '04'])
    expect(doc.text()).not.toMatch(/p\.\s?\d/)
  })

  it('CF-02: dúvidas do tatuador apontam a parte do plano que responde', async () => {
    const w = await abrir('/diagnostico')
    const s = secao(w, 'duvidas')
    expect(s.attributes('id')).toBe('duvidas')
    expect(s.find('h2').text()).toBe('Qual destas dúvidas é a sua hoje?')
    const botoes = s.findAll('.duvidas-escolha__opcao')
    expect(botoes).toHaveLength(5)
    expect(s.find('[role="status"]').text()).toContain('A resposta está em')
    expect(botoes.map((b) => b.find('.duvidas-escolha__ordem').text())).toEqual(['01', '02', '03', '04', '05'])
    expect(botoes[0].attributes('aria-pressed')).toBe('true')
    await botoes[1].trigger('click')
    expect(botoes[1].attributes('aria-pressed')).toBe('true')
    // cada dúvida tem o próprio número (a posição na lista): o painel mostra 01 a 05, sem repetir
    const numeros = []
    for (const b of botoes) {
      await b.trigger('click')
      numeros.push(s.find('.duvidas-escolha__n').text())
    }
    expect(numeros).toEqual(['01', '02', '03', '04', '05'])
  })

  it('CF-03: caminho em 4 passos com "Você está aqui" no Diagnóstico', async () => {
    const w = await abrir('/diagnostico')
    const s = secao(w, 'caminho')
    expect(s.find('h2').text()).toBe('O Raio-X mostra onde está o problema. O Diagnóstico mostra o caminho.')
    const passos = s.findAll('.linha-passos__item')
    expect(passos.map((p) => p.find('h3').text())).toEqual([
      'Raio-X do Posicionamento',
      'Conversa sobre o seu caso',
      'Diagnóstico de Território',
      'Devolutiva e próximo passo',
    ])
    expect(passos[0].text()).toContain(negocio.prazoRaioX)
    expect(passos[2].classes()).toContain('linha-passos__item--aqui')
    expect(passos[2].text()).toContain('Você está aqui')
    expect(passos[2].text()).toContain(negocio.prazoDiagnostico)
    expect(s.text().match(/Você está aqui/g)).toHaveLength(1)
  })

  it('CF-04: para quem é e para quem ainda não é (3 e 3)', async () => {
    const w = await abrir('/diagnostico')
    const s = secao(w, 'paraquem')
    expect(s.classes()).toContain('secao--escura')
    expect(s.find('.lista-filtro--sim .lista-filtro__titulo').text()).toBe('É para você se')
    expect(s.findAll('.lista-filtro--sim li')).toHaveLength(3)
    expect(s.find('.lista-filtro--nao .lista-filtro__titulo').text()).toBe('Ainda não é para você se')
    expect(s.findAll('.lista-filtro--nao li')).toHaveLength(3)
  })

  it('CF-05: prazo, valor só na conversa do Raio-X e o plano é seu', async () => {
    const w = await abrir('/diagnostico')
    const s = secao(w, 'prazo')
    expect(s.classes()).toContain('secao--azul')
    const cards = s.findAll('.cards-entrega__item')
    expect(cards).toHaveLength(3)
    expect(cards[0].text()).toContain(negocio.prazoDiagnostico)
    expect(cards[1].text()).toMatch(/na conversa do Raio-X/i)
    expect(cards[2].text()).toContain('O plano é seu')
    expect(cards[2].classes()).toContain('cards-entrega__item--destaque')
  })

  it('CF-06: FAQ com 6 perguntas e CTA final com rótulo e CTA rastreado', async () => {
    const w = await abrir('/diagnostico')
    const faq = secao(w, 'faq')
    const perguntas = faq.findAll('summary').map((s) => s.text())
    expect(perguntas).toHaveLength(6)
    expect(perguntas).toContain('Preciso fazer o Raio-X antes?')
    expect(perguntas).toContain('Consigo executar o plano sozinho?')
    expect(perguntas).toContain('Vocês prometem resultado?')
    const final = secao(w, 'final')
    expect(final.find('.rotulo').text()).toBe('Passo 1 de 4')
    expect(final.find('h2').text()).toContain('O plano começa pelo Raio-X do Posicionamento.')
    const cta = final.find('a')
    expect(cta.attributes('href')).toBe('/raio-x')
    await cta.trigger('click')
    expect(window.dataLayer.at(-1)).toMatchObject({ event: 'clique_cta', posicao: 'fim' })
  })

  it('CI-01: sem preço e sem as palavras que o fundador proibiu', async () => {
    await abrir('/diagnostico')
    const t = document.querySelector('main').textContent
    for (const re of [
      /R\$/,
      /\bbio\b/i,
      /\bfeed\b/i,
      /destaques/i,
      /auditamos/i,
      /engajamento/i,
      /refer[eê]ncias/i,
      /lotar/i,
      /à mão/i,
      /nossa equipe/i,
      /sem contrato/i,
    ])
      expect(t).not.toMatch(re)
  })

  it('CI-02: um H1, JSON válido, todos os CTAs vão ao Raio-X e sem violações de acessibilidade', async () => {
    const w = await abrir('/diagnostico')
    expect(w.findAll('h1')).toHaveLength(1)
    const json = (await import('../../src/content/paginas/diagnostico.json')).default
    expect(() => validarPagina(json, 'diagnostico.json')).not.toThrow()
    for (const a of w.findAll('main a.btn--primario')) expect(a.attributes('href')).toBe('/raio-x')
    const r = await axe.run(document.querySelector('main'), { rules: { region: { enabled: false } } })
    expect(r.violations.map((v) => v.id)).toEqual([])
  })
})
