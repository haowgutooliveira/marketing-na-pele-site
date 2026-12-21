// Nova UI da /metodo (spec docs/specs/metodo-nova-ui.md, CF-01 a CF-09 e CI-01 a CI-03).
import { describe, it, expect, beforeEach } from 'vitest'
import axe from 'axe-core'
import { abrir } from '../helpers.js'
import { negocio } from '../../src/data/negocio.js'
import { validarPagina } from '../../src/lib/paginas.js'

beforeEach(() => {
  document.body.innerHTML = ''
  window.dataLayer = []
})

// SecaoComparar e SecaoFaq não ganham classe nova (o golden de /diagnostico não muda): achadas pelo conteúdo
const CHAVES = ['hero', 'contraste', 'causa', 'fases', 'jornada', 'compromissos', 'caminho', 'faq', 'final']
const chave = (s) => {
  if (s.classList.contains('modulo-stage')) return 'hero'
  if (s.querySelector('.comparar')) return 'contraste'
  if (s.classList.contains('secao-causa')) return 'causa'
  if (s.classList.contains('secao-fases')) return 'fases'
  if (s.classList.contains('secao-jornada')) return 'jornada'
  if (s.classList.contains('secao-diferenciais')) return 'compromissos'
  if (s.classList.contains('secao-caminho')) return 'caminho'
  if (s.querySelector('details')) return 'faq'
  if (s.classList.contains('cta-final')) return 'final'
  return s.className
}
const secoes = () => [...document.querySelectorAll('main section')].filter((s) => !s.parentElement.closest('section'))
const secao = (w, k) => {
  const el = secoes().find((s) => chave(s) === k)
  return w.findAll('main section').find((s) => s.element === el)
}

describe('/metodo nova', () => {
  it('CF-09: seções na ordem do fluxo e um só H1', async () => {
    const w = await abrir('/metodo')
    expect(secoes().map(chave)).toEqual(CHAVES)
    expect(w.findAll('h1')).toHaveLength(1)
  })

  it('CF-01: hero com H1, apoio de hoje, CTA ao Raio-X, link da jornada e 3 camadas', async () => {
    const w = await abrir('/metodo')
    const hero = secao(w, 'hero')
    expect(hero.find('h1').text()).toBe('Agenda por Evidência')
    expect(hero.find('h1 .traco').text()).toBe('Evidência')
    expect(hero.find('.lead').text()).toBe(
      'A maioria do marketing para tatuador começa por postar mais. O nosso começa por entender o cliente que você quer atender, para o seu perfil falar com ele.',
    )
    const cta = hero.find('a.btn--primario')
    expect(cta.text()).toBe('Ver isso aplicado no meu perfil')
    expect(cta.attributes('href')).toBe('/raio-x')
    expect(hero.find('a.btn--secundario').text()).toBe('Ver a jornada completa')
    expect(hero.find('a.btn--secundario').attributes('href')).toBe('/metodo#jornada')
    expect(hero.findAll('.pilha-camadas__item')).toHaveLength(3)
    expect(hero.findAll('.pilha-camadas__titulo').map((t) => t.text())).toEqual([
      'Quem é o seu cliente ideal',
      'Como o seu perfil fala com ele',
      'A jornada até a agenda',
    ])
  })

  it('CF-02: contraste entre o marketing comum e a Agenda por Evidência', async () => {
    const w = await abrir('/metodo')
    const s = secao(w, 'contraste')
    expect(s.find('.frase-grande').text()).toContain('A maioria começa pelo post.')
    expect(s.find('.frase-grande').text()).toContain('A gente começa pelo cliente.')
    expect(s.findAll('.comparar > div')).toHaveLength(2)
    expect(s.findAll('.comparar > div').map((c) => c.find('.mono-dim').text())).toEqual([
      'Marketing comum',
      'Agenda por Evidência',
    ])
  })

  it('CF-03: causa sem revelar o que analisamos e com a frase de fecho aprovada', async () => {
    const w = await abrir('/metodo')
    const s = secao(w, 'causa')
    expect(s.classes()).toContain('secao--escura')
    expect(s.find('h2').text()).toBe('Por que postar mais não resolve')
    expect(s.text()).toContain('não diz para quem ele é')
    expect(s.text()).toContain(
      'antes do próximo post, entendemos quem é o cliente que você quer atender e o que faz ele escolher você.',
    )
    expect(s.text()).toContain('Agenda por Evidência')
    expect(s.text()).not.toMatch(/\bbio\b|\bfeed\b|destaques/i)
  })

  it('CF-04: três fases, cada uma com "Você recebe:"', async () => {
    const w = await abrir('/metodo')
    const s = secao(w, 'fases')
    expect(s.classes()).toContain('secao--azul')
    expect(s.find('.rotulo').text()).toBe('Como funciona')
    expect(s.findAll('.cards-entrega__item h3').map((h) => h.text())).toEqual(['Entender', 'Posicionar', 'Implantar'])
    const entregas = s.findAll('.cards-entrega__entrega').map((e) => e.text())
    expect(entregas).toHaveLength(3)
    for (const e of entregas) expect(e).toMatch(/^Você recebe:/)
    expect(entregas[0]).toContain(negocio.prazoDiagnostico)
  })

  it('CF-05: jornada com id, 6 abas na ordem do funil e o painel da 1ª', async () => {
    const w = await abrir('/metodo')
    const s = secao(w, 'jornada')
    expect(s.attributes('id')).toBe('jornada')
    expect(s.findAll('[role="tab"] strong').map((a) => a.text())).toEqual([
      'Atrair',
      'Ativar',
      'Converter',
      'Receita',
      'Recorrência',
      'Recomendação',
    ])
    expect(s.find('[role="tabpanel"]').text()).toContain('Para o seu cliente')
    await s.findAll('[role="tab"]')[5].trigger('click')
    expect(s.find('[role="tabpanel"]').text()).toContain('Na sua agenda')
  })

  it('CF-06: compromissos de processo, com o contrato e o relatório', async () => {
    const w = await abrir('/metodo')
    const s = secao(w, 'compromissos')
    expect(s.findAll('.cards-entrega__item')).toHaveLength(4)
    const t = s.text()
    expect(t).toContain(negocio.prazoDiagnostico)
    expect(t).toContain('Relatório todo mês')
    expect(t).toMatch(/sem multa/i)
    expect(t).toContain('30 dias')
    expect(t).toContain('Não prometemos número de clientes')
  })

  it('CF-07: por onde começar, com o CTA do Raio-X rastreado e links internos', async () => {
    const w = await abrir('/metodo')
    const s = secao(w, 'caminho')
    expect(s.classes()).not.toContain('secao--azul')
    const passos = s.findAll('.cards-caminho__passo')
    expect(passos.map((p) => p.find('h3').text())).toEqual([
      'Raio-X do Posicionamento',
      'Diagnóstico de Território',
      'Agenda por Evidência',
    ])
    expect(passos[0].find('.cards-caminho__meta').text()).toContain(negocio.prazoRaioX)
    const cta = passos[0].find('a')
    expect(cta.attributes('href')).toBe('/raio-x')
    await cta.trigger('click')
    expect(window.dataLayer).toContainEqual({ event: 'clique_cta', posicao: 'caminho', origem: '' })
    expect(passos[1].find('a').attributes('href')).toBe('/diagnostico')
  })

  it('CF-08: FAQ com as 5 objeções e CTA final ao Raio-X', async () => {
    const w = await abrir('/metodo')
    const faq = secao(w, 'faq')
    expect(faq.find('h2').text()).toBe('Dúvidas sobre o método')
    expect(faq.findAll('summary').map((s) => s.text().replace(/\s*\+$/, ''))).toEqual([
      'Vou ter que postar todo dia?',
      'O meu mercado é diferente. Funciona na minha cidade?',
      'Vou ter que virar influenciador?',
      'Já tentei anúncio e não funcionou. Por que agora seria diferente?',
      'Em quanto tempo vejo resultado?',
    ])
    const fim = secao(w, 'final')
    expect(fim.find('a.btn--primario').attributes('href')).toBe('/raio-x')
  })

  it('CI-01: sem palavras proibidas pelo fundador', async () => {
    await abrir('/metodo')
    const t = document.querySelector('main').textContent
    for (const re of [
      /\bbio\b/i,
      /\bfeed\b/i,
      /destaques/i,
      /auditamos/i,
      /engajamento/i,
      /refer[eê]ncias/i,
      /lotar/i,
      /R\$/,
      /à mão/i,
      /nossa equipe/i,
    ])
      expect(t, String(re)).not.toMatch(re)
  })

  it('CI-02: o JSON recusa módulos novos sem os campos obrigatórios', () => {
    const pag = (component, data) => ({ seo: {}, components: [{ component, data }] })
    expect(() => validarPagina(pag('SecaoJornadaAbas', { titulo: 'X' }), 'metodo.json')).toThrow(
      'metodo.json › components[0] › etapas ausente',
    )
    expect(() =>
      validarPagina(
        pag('SecaoHeroCamadas', { titulo: 'X', imagem: { src: '/fotos/20.jpg', alt: 'a' } }),
        'metodo.json',
      ),
    ).toThrow('metodo.json › components[0] › camadas ausente')
  })

  it('CI-03: a /metodo não tem violações de acessibilidade', async () => {
    await abrir('/metodo')
    const r = await axe.run(document.querySelector('main'), { rules: { region: { enabled: false } } })
    expect(r.violations.map((v) => v.id)).toEqual([])
  })
})
