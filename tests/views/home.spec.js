// Nova UI da Home (spec docs/specs/home-nova-ui.md, CF-01 a CF-07 e CI-01 a CI-04).
import { describe, it, expect, beforeEach } from 'vitest'
import { readFileSync } from 'node:fs'
import axe from 'axe-core'
import { abrir } from '../helpers.js'
import { negocio } from '../../src/data/negocio.js'
import { validarPagina } from '../../src/lib/paginas.js'

beforeEach(() => {
  document.body.innerHTML = ''
  window.dataLayer = []
})

const CHAVES = [
  ['modulo-stage', 'hero'],
  ['secao-dores', 'dores'],
  ['secao-causa', 'causa'],
  ['secao-diferenciais', 'diferenciais'],
  ['secao-caminho', 'caminho'],
  ['secao-artigos', 'artigos'],
  ['secao-faq', 'faq'],
  ['cta-final', 'final'],
]
// SecaoArtigosDestaque e SecaoFaq não ganham classe nova (o golden de /diagnostico não muda): achadas pelo conteúdo
const classeDe = (s) => {
  if (s.querySelector('.card-artigo')) return 'secao-artigos'
  if (s.querySelector('details')) return 'secao-faq'
  return CHAVES.map(([c]) => c).find((c) => s.classList.contains(c)) ?? s.className
}
const chave = (s) => CHAVES.find(([classe]) => classe === classeDe(s))?.[1] ?? s.className
const secoes = () => [...document.querySelectorAll('main section')].filter((s) => !s.parentElement.closest('section'))
const secao = (w, classe) => {
  const el = secoes().find((s) => classeDe(s) === classe)
  return w.findAll('main section').find((s) => s.element === el)
}

describe('Home nova', () => {
  it('CF-07: seções na ordem do fluxo e um só H1', async () => {
    const w = await abrir('/')
    expect(secoes().map(chave)).toEqual(CHAVES.map(([, k]) => k))
    expect(w.findAll('h1')).toHaveLength(1)
  })

  it('CF-01: hero com o texto de hoje, foto de fundo, 3 selos e a agenda com 2 estados', async () => {
    const w = await abrir('/')
    const hero = secao(w, 'modulo-stage')
    expect(hero.classes()).toContain('modulo-stage--com-lateral')
    expect(hero.find('.rotulo').text()).toBe('Marketing de performance para tatuagem')
    expect(hero.find('h1').text()).toContain('paga o que o seu trabalho vale.')
    expect(hero.find('.btn--primario').text()).toBe('Pedir meu Raio-X do Posicionamento')
    expect(hero.find('img.modulo-stage__foto, .modulo-stage__foto img').attributes('src')).toContain('/fotos/28')
    expect(hero.findAll('.modulo-stage__selos li').map((l) => l.text())).toEqual([
      'Só tatuadores, body piercers e estúdios',
      'Sem virar influenciador',
      'Começa grátis',
    ])
    const agenda = hero.find('.modulo-stage__lateral .agenda-comp')
    expect(agenda.find('.agenda-comp__titulo').text()).toBe('Sua agenda do mês')
    expect(agenda.findAll('button').map((b) => b.text())).toEqual(['Hoje', 'Com o perfil certo'])
    expect(agenda.find('[role="status"]').text()).toContain('Semana cheia, semana vazia.')
    await agenda.findAll('button')[1].trigger('click')
    expect(agenda.find('[role="status"]').text()).toContain('Semanas no mesmo ritmo.')
    expect(agenda.find('.agenda-comp__nota').text()).toBe('Ilustração · não é um resultado prometido')
  })

  it('CF-02: "Você já pensou isso?" com 4 cards de dor', async () => {
    const w = await abrir('/')
    const dores = secao(w, 'secao-dores')
    expect(dores.find('h2').text()).toBe('Você já pensou isso?')
    expect(dores.findAll('.cards-dor__card')).toHaveLength(4)
  })

  it('CF-03: causa sem revelar o que analisamos, 3 itens e CTA rastreado', async () => {
    const w = await abrir('/')
    const causa = secao(w, 'secao-causa')
    expect(causa.classes()).toContain('secao--escura')
    expect(causa.find('h2').text()).toBe('Não é o seu trabalho. É para quem o seu perfil fala.')
    expect(causa.text()).toContain('não diz para quem ele é')
    expect(causa.text()).toContain('O Raio-X do Posicionamento mostra para quem o seu perfil está falando hoje.')
    expect(causa.findAll('.secao-causa__item')).toHaveLength(3)
    const a = causa.find('a.btn')
    expect(a.text()).toBe('Ver para quem o meu perfil fala')
    expect(a.attributes('href')).toBe('/raio-x')
    await a.trigger('click')
    expect(window.dataLayer).toContainEqual({ event: 'clique_cta', posicao: 'causa', origem: '' })
  })

  it('CF-04: por que a gente, com 3 pilares e o que a gente não faz', async () => {
    const w = await abrir('/')
    const dif = secao(w, 'secao-diferenciais')
    expect(dif.find('h2').text()).toBe('Não é agência genérica. É marketing feito para tatuagem.')
    expect(dif.findAll('.cards-entrega__item h3').map((h) => h.text())).toEqual([
      'Só tatuagem',
      'Dados do seu mercado, não palpite',
      'Do primeiro olhar ao cliente que volta',
    ])
    expect(dif.findAll('.lista-filtro--nao li')).toHaveLength(3)
  })

  it('CF-05: caminho Raio-X → Diagnóstico → Agenda por Evidência, com prazos do negócio', async () => {
    const w = await abrir('/')
    const cam = secao(w, 'secao-caminho')
    expect(cam.classes()).toContain('secao--azul')
    const passos = cam.findAll('.cards-caminho__passo')
    expect(passos.map((p) => p.find('h3').text())).toEqual([
      'Raio-X do Posicionamento',
      'Diagnóstico de Território',
      'Agenda por Evidência',
    ])
    expect(passos[0].find('.cards-caminho__meta').text()).toContain(negocio.prazoRaioX)
    expect(passos[1].find('.cards-caminho__meta').text()).toContain(negocio.prazoDiagnostico)
    expect(cam.findAll('.cards-caminho__selo').map((s) => s.text())).toEqual(['Você começa aqui'])
    const cta = passos[0].find('a')
    expect(cta.attributes('href')).toBe('/raio-x')
    await cta.trigger('click')
    expect(window.dataLayer).toContainEqual({ event: 'clique_cta', posicao: 'caminho', origem: '' })
    expect(passos[1].find('a').attributes('href')).toBe('/diagnostico')
    expect(passos[2].find('a').attributes('href')).toBe('/metodo')
    expect(cam.text()).toContain('Não há obrigação')
  })

  it('CF-06: "Para ler antes de decidir" com 3 artigos', async () => {
    const w = await abrir('/')
    const art = secao(w, 'secao-artigos')
    expect(art.find('h2').text()).toBe('Para ler antes de decidir')
    expect(art.findAll('.card-artigo')).toHaveLength(3)
  })

  it('CI-01: sem palavras proibidas pelo fundador (fora dos resumos de artigos do blog)', async () => {
    await abrir('/')
    const main = document.querySelector('main').cloneNode(true)
    main.querySelectorAll('.card-artigo').forEach((c) => c.remove())
    const t = main.textContent
    for (const re of [
      /\bbio\b/i,
      /\bfeed\b/i,
      /auditamos/i,
      /engajamento/i,
      /refer[eê]ncias/i,
      /lotar/i,
      /R\$/,
      /à mão/i,
      /nossa equipe/i,
      /quer ver/i,
    ])
      expect(t, String(re)).not.toMatch(re)
  })

  it('CI-02: a transição da agenda para com prefers-reduced-motion', () => {
    const css = readFileSync('src/assets/main.css', 'utf8')
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{[^\n]*\.agenda-comp__dia \{ transition: none; \}/)
  })

  it('CI-03: o JSON recusa módulos novos sem os campos obrigatórios', () => {
    const pag = (component, data) => ({ seo: {}, components: [{ component, data }] })
    expect(() => validarPagina(pag('SecaoCaminho', { titulo: 'X' }), 'home.json')).toThrow(
      'home.json › components[0] › passos ausente',
    )
    expect(() =>
      validarPagina(pag('SecaoHeroAgenda', { titulo: 'X', imagem: { src: '/fotos/28.jpg', alt: 'a' } }), 'home.json'),
    ).toThrow('home.json › components[0] › agenda ausente')
  })

  it('CI-04: a Home não tem violações de acessibilidade', async () => {
    await abrir('/')
    const r = await axe.run(document.querySelector('main'), { rules: { region: { enabled: false } } })
    expect(r.violations.map((v) => v.id)).toEqual([])
  })
})
