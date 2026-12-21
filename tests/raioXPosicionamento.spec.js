// Raio-X do Posicionamento (docs/specs/raio-x-do-posicionamento.md): copy nova, prazo, CTAs do blog e home.
import { describe, it, expect, beforeEach } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { abrir } from './helpers.js'
import { negocio } from '../src/data/negocio.js'

beforeEach(() => {
  document.body.innerHTML = ''
  document.head.innerHTML = ''
  window.dataLayer = []
})

const antes = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)
const textoLimpo = (el) => el.textContent.replace(/\s+/g, ' ').trim()

function arquivos(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    if (statSync(p).isDirectory()) return n === '__tests__' ? [] : arquivos(p)
    return /\.(vue|js|json|md|html)$/.test(n) ? [p] : []
  })
}
const FONTES = [...arquivos('src'), 'index.html']

describe('CF-01: LP /raio-x com a copy do Raio-X do Posicionamento', () => {
  it('rótulo, H1, apoio e botão do hero', async () => {
    const w = await abrir('/raio-x')
    const main = w.find('main').element
    expect(textoLimpo(main.querySelector('.rotulo'))).toBe(
      'Raio-X do Posicionamento · gratuito · feito à mão · sem senha',
    )
    expect(textoLimpo(main.querySelector('h1'))).toBe(
      'O cliente que paga o que você vale já passou pelo seu perfil. O que ele viu?',
    )
    expect(main.querySelector('.lead').textContent).toContain('Peça o Raio-X do Posicionamento do seu Instagram.')
    expect(main.querySelector('.lead').textContent).toContain(`Resposta em até ${negocio.prazoRaioX}.`)
    expect(textoLimpo(main.querySelector('a[href="#form-raiox"]'))).toBe('Quero meu Raio-X do Posicionamento')
  })
  it('os 3 entregáveis, com a conversa de 20 minutos no 03', async () => {
    const w = await abrir('/raio-x')
    const itens = w.findAll('.beneficios li strong').map((s) => s.text())
    expect(itens).toEqual([
      '3 achados sobre o seu posicionamento',
      'Comparação com as suas referências',
      'Uma conversa de 20 minutos',
    ])
  })
  it('FAQ com o "Por que é gratuito?" e o formulário presente', async () => {
    const w = await abrir('/raio-x')
    expect(w.text()).toContain('Por que é gratuito?')
    expect(w.text()).toContain('atendemos um número limitado de perfis por semana')
    expect(w.find('#form-raiox form').exists()).toBe(true)
  })
  it('título e descrição de SEO novos', async () => {
    await abrir('/raio-x')
    expect(document.title).toBe('Raio-X do Posicionamento: análise gratuita do seu Instagram | Marketing na Pele')
    expect(document.head.querySelector('meta[name="description"]').getAttribute('content')).toContain(
      'mais uma conversa de 20 minutos',
    )
  })
})

describe('CF-02: prazo do Raio-X', () => {
  it('é 5 dias úteis', () => {
    expect(negocio.prazoRaioX).toBe('5 dias úteis')
  })
  it('nenhum arquivo do site promete "3 dias úteis"', () => {
    const com = FONTES.filter((f) => /3 dias úteis/i.test(readFileSync(f, 'utf8')))
    expect(com).toEqual([])
  })
})

describe('CF-06 / CI-03: CTAs do artigo (pilar agenda)', () => {
  const ARTIGO = '/blog/agenda-cheia-tatuador'
  it('a linha do topo vem logo depois do "Em 30 segundos" e rastreia topo-artigo', async () => {
    const w = await abrir(ARTIGO)
    const resumo = document.querySelector('[data-teste="resumo"]')
    const topo = document.querySelector('[data-teste="cta-topo"]')
    expect(topo).not.toBeNull()
    expect(antes(resumo, topo)).toBe(true)
    expect(antes(topo, document.querySelector('[data-teste="cta-meio"]'))).toBe(true)
    expect(textoLimpo(topo)).toContain('Prefere que a gente olhe o seu perfil?')
    const link = w.find('[data-teste="cta-topo"] a')
    expect(link.text()).toContain('Pedir o Raio-X do Posicionamento gratuito')
    expect(link.attributes('href')).toBe('/raio-x?de=agenda-cheia-tatuador')
    await link.trigger('click')
    expect(window.dataLayer).toContainEqual({
      event: 'clique_cta',
      posicao: 'topo-artigo',
      origem: 'agenda-cheia-tatuador',
    })
  })
  it('o banner do meio usa o título e o botão do pilar agenda', async () => {
    const w = await abrir(ARTIGO)
    const meio = w.find('[data-teste="cta-meio"]')
    expect(meio.find('.banner-cta__titulo').text()).toBe('A agenda oscila. O seu perfil pode estar explicando por quê.')
    expect(meio.find('a').text()).toBe('Ver o que o meu perfil comunica')
  })
  it('o banner do fim tem o título novo e o botão do pilar', async () => {
    const w = await abrir(ARTIGO)
    const fim = w.find('[data-teste="cta-fim"]')
    expect(fim.find('.banner-cta__titulo').text()).toBe('Você leu o diagnóstico geral. Quer o do seu perfil?')
    expect(fim.find('a').text()).toBe('Ver o que o meu perfil comunica')
  })
})

describe('CF-07 / CI-04: banner na listagem do blog', () => {
  it('/blog: o banner fica entre o 3º e o 4º card, com posicao blog-lista e a nota do prazo', async () => {
    const w = await abrir('/blog')
    const banners = document.querySelectorAll('[data-teste="cta-lista"]')
    expect(banners).toHaveLength(1)
    const cards = [...document.querySelectorAll('main .grid-cards .card-artigo')]
    expect(cards.length).toBeGreaterThan(3)
    expect(antes(cards[2], banners[0])).toBe(true)
    expect(antes(banners[0], cards[3])).toBe(true)
    const banner = w.find('[data-teste="cta-lista"]')
    expect(banner.find('.banner-cta__titulo').text()).toBe(
      'Lendo sobre agenda, preço e posicionamento? Veja como isso aparece no seu perfil.',
    )
    expect(banner.find('.banner-cta__nota').text()).toBe(
      `Gratuito. Feito à mão. Resposta em até ${negocio.prazoRaioX}.`,
    )
    await banner.find('a').trigger('click')
    expect(window.dataLayer).toContainEqual({ event: 'clique_cta', posicao: 'blog-lista', origem: '' })
  })
  it('/blog não tem mais o banner antigo do fim (um banner só)', async () => {
    await abrir('/blog')
    expect(document.querySelectorAll('main .banner-cta')).toHaveLength(1)
  })
  for (const pilar of ['agenda', 'autoridade-e-posicionamento']) {
    it(`/blog/pilar/${pilar} (3 artigos ou menos): o banner aparece uma vez, depois da lista`, async () => {
      await abrir(`/blog/pilar/${pilar}`)
      const banners = document.querySelectorAll('main .banner-cta')
      expect(banners).toHaveLength(1)
      expect(banners[0].matches('[data-teste="cta-lista"]')).toBe(true)
      const cards = [...document.querySelectorAll('main .card-artigo')]
      expect(cards.length).toBeLessThanOrEqual(3)
      expect(antes(cards.at(-1), banners[0])).toBe(true)
    })
  }
})

describe('CF-08: home', () => {
  it('rótulo e H1 de marketing de performance', async () => {
    const w = await abrir('/')
    const stage = w.find('main .modulo-stage')
    expect(stage.find('.rotulo').text()).toBe('Marketing de performance para tatuagem')
    expect(textoLimpo(stage.find('h1').element)).toBe(
      'Agenda previsível com o cliente que paga o que o seu trabalho vale.',
    )
    expect(stage.find('.btn--primario').text()).toBe('Pedir meu Raio-X do Posicionamento')
  })
  it('a seção de artigos vem logo depois do hero, com 6 cards', async () => {
    await abrir('/')
    const secoes = [...document.querySelector('main').querySelectorAll(':scope section, :scope > * > section')]
    const stage = document.querySelector('main .modulo-stage')
    const artigos = [...document.querySelectorAll('main section')].find((s) =>
      s.textContent.includes('Marketing de performance para tatuagem, sem rodeio'),
    )
    expect(secoes.length).toBeGreaterThan(1)
    expect(artigos).toBeDefined()
    const depoisDoStage = [...document.querySelectorAll('main section')].filter(
      (s) => s !== stage && !stage.contains(s) && antes(stage, s),
    )[0]
    expect(depoisDoStage).toBe(artigos)
    expect(artigos.querySelectorAll('.card-artigo')).toHaveLength(6)
  })
  it('FAQ: "Vocês vão me vender alguma coisa?" cita a conversa de 20 minutos', async () => {
    const w = await abrir('/')
    const det = w.findAll('details').find((d) => d.text().includes('Vocês vão me vender alguma coisa?'))
    expect(det.text()).toContain('conversa de 20 minutos')
  })
})

describe('CF-09: Diagnóstico de Território', () => {
  it('H1, coluna gratuita e CTA', async () => {
    const w = await abrir('/diagnostico')
    expect(textoLimpo(w.find('main h1').element)).toBe(
      'Pare de adivinhar o que postar. Veja o que o seu cliente ideal já provou que quer.',
    )
    expect(w.text()).toContain('Raio-X do Posicionamento · gratuito')
    expect(w.text()).toContain('Conversa de 20 min')
    const ctas = w.findAll('main a').filter((a) => a.text() === 'Começar pelo Raio-X do Posicionamento')
    expect(ctas.length).toBeGreaterThanOrEqual(1)
    expect(w.text()).toContain('O valor é informado na conversa do Raio-X')
    expect(w.text()).not.toContain('devolutiva do Raio-X')
  })
})

describe('CF-10: rodapé e obrigado', () => {
  it('o rodapé leva ao "Raio-X do Posicionamento"', async () => {
    const w = await abrir('/blog')
    const link = w.findAll('footer a').find((a) => a.attributes('href') === '/raio-x')
    expect(link.text()).toBe('Raio-X do Posicionamento')
  })
  it('o obrigado cita o prazo e a conversa de 20 minutos', async () => {
    const w = await abrir('/obrigado')
    expect(w.text()).toContain(`Analisamos o seu perfil público em até ${negocio.prazoRaioX}.`)
    expect(w.text()).toContain('Você recebe os 3 achados e marcamos uma conversa de 20 minutos.')
  })
})

describe('CI-01: a chamada do concorrente não aparece no site', () => {
  it('nenhum arquivo do site usa "avaliação estratégica"', () => {
    const com = FONTES.filter((f) => /avalia[cç][aã]o\s+estrat[eé]gica/i.test(readFileSync(f, 'utf8')))
    expect(com).toEqual([])
  })
  it('nenhuma tela renderizada usa "avaliação estratégica"', async () => {
    for (const r of ['/', '/raio-x', '/diagnostico', '/blog', '/blog/agenda-cheia-tatuador', '/obrigado']) {
      document.body.innerHTML = ''
      const w = await abrir(r)
      expect(w.text(), r).not.toMatch(/avalia[cç][aã]o\s+estrat[eé]gica/i)
    }
  })
})

// ---------------------------------------------------------------------------
// Fase 2: copy de posicionamento ("para quem o seu perfil fala")
// ---------------------------------------------------------------------------
const CAUSA = 'não diz para quem ele é'

describe('F2-CF-02: home com a seção da causa depois do mural', () => {
  it('título, texto e posição entre o mural e o método', async () => {
    await abrir('/')
    const secoes = [...document.querySelectorAll('main section')]
    const mural = document.querySelector('main .mural').closest('section')
    const causa = secoes.find((s) => s.textContent.includes('É para quem o seu perfil fala.'))
    const metodo = secoes.find((s) => s.textContent.includes('O método Agenda por Evidência'))
    expect(causa).toBeDefined()
    expect(causa.classList.contains('secao--escura')).toBe(true)
    expect(textoLimpo(causa.querySelector('h2'))).toBe('Não é o seu trabalho. É para quem o seu perfil fala.')
    expect(causa.textContent).toContain(CAUSA)
    expect(causa.textContent).toContain('O Raio-X do Posicionamento mostra para quem o seu perfil está falando hoje.')
    const depoisDoMural = secoes.filter((s) => antes(mural, s) && !mural.contains(s))[0]
    expect(depoisDoMural).toBe(causa)
    expect(antes(causa, metodo)).toBe(true)
  })
  it('o botão leva ao Raio-X e rastreia posicao=causa', async () => {
    const w = await abrir('/')
    const sec = w.findAll('main section').find((s) => s.text().includes('É para quem o seu perfil fala.'))
    const a = sec.find('a')
    expect(a.text()).toBe('Ver para quem o meu perfil fala')
    expect(a.attributes('href')).toBe('/raio-x')
    await a.trigger('click')
    expect(window.dataLayer).toContainEqual({ event: 'clique_cta', posicao: 'causa', origem: '' })
  })
  it('o hero da home não muda', async () => {
    const w = await abrir('/')
    expect(textoLimpo(w.find('main .modulo-stage h1').element)).toBe(
      'Agenda previsível com o cliente que paga o que o seu trabalho vale.',
    )
  })
})

describe('F2-CF-03: /raio-x cita a causa', () => {
  it('o apoio fala em descobrir para quem o perfil está falando', async () => {
    const w = await abrir('/raio-x')
    expect(w.find('main .lead').text()).toContain('para descobrir para quem o seu perfil está falando hoje')
  })
  it('FAQ "Por que postar mais não resolve?" logo depois de "Por que é gratuito?"', async () => {
    const w = await abrir('/raio-x')
    const titulos = w.findAll('summary').map((s) => s.text())
    const i = titulos.indexOf('Por que é gratuito?')
    expect(i).toBeGreaterThanOrEqual(0)
    expect(titulos[i + 1]).toBe('Por que postar mais não resolve?')
    const det = w.findAll('details').find((d) => d.text().includes('Por que postar mais não resolve?'))
    expect(det.text()).toContain(CAUSA)
  })
})

describe('F2-CF-04: /metodo abre pela causa', () => {
  it('o apoio do topo é a P.U.V. de contraste', async () => {
    const w = await abrir('/metodo')
    expect(w.find('main .modulo-stage .lead').text()).toBe(
      'Enquanto o mercado promete resultado e esconde o processo, mostramos o processo: auditamos quem já atrai o seu cliente e criamos o seu marketing a partir do que esse público já provou que engaja.',
    )
  })
  it('o bloco "Por que postar mais não resolve" vem antes de "Como funciona"', async () => {
    await abrir('/metodo')
    const h2 = [...document.querySelectorAll('main h2')]
    const causa = h2.find((h) => h.textContent.trim() === 'Por que postar mais não resolve')
    const como = h2.find((h) => h.textContent.trim() === 'Como funciona')
    expect(causa).toBeDefined()
    expect(antes(causa, como)).toBe(true)
    const bloco = causa.closest('section')
    expect(bloco.textContent).toContain(CAUSA)
    expect(bloco.textContent).toContain('Agenda por Evidência')
  })
})

describe('F2-CI-01: guarda de termos (afirmações de risco sobre nós mesmos)', () => {
  const PROIBIDOS = [
    /\b(o|a) únic[oa] (agência|método)\b/i,
    /\bsomos (os |as |a |o )?(primeir|pioneir|únic)/i,
    /\b(ajudamos|vamos|garantimos)( você| te)? a lotar\b/i,
    /\blotamos\b/i,
    /\bnossa equipe\b/i,
    /\bnossos especialistas\b/i,
    /tattoofamily/i,
    /\baprendiz\b/i,
    /sem destinatário/i,
  ]
  it('nenhum arquivo do site faz essas afirmações', () => {
    const achados = FONTES.flatMap((f) => {
      const t = readFileSync(f, 'utf8')
      return PROIBIDOS.filter((r) => r.test(t)).map((r) => `${f}: ${r}`)
    })
    expect(achados).toEqual([])
  })
  it('o uso crítico em artigo continua permitido', () => {
    const t = 'Cursos prometem "lotar a agenda em 60 dias". Você não precisa ser pioneiro para posicionar.'
    expect(PROIBIDOS.filter((r) => r.test(t))).toEqual([])
  })
})

describe('F2-CI-02: voz plural nas páginas de captação', () => {
  for (const r of ['/raio-x', '/obrigado']) {
    it(`${r} não fala em nome do Guto`, async () => {
      const w = await abrir(r)
      expect(w.find('main').text()).not.toContain('Guto')
    })
  }
})

describe('F2: botão amarelo na faixa escura da causa', () => {
  const css = readFileSync('src/assets/main.css', 'utf8')
  it('o botão primário dentro de .secao--escura .acoes é amarelo, como o do hero', () => {
    expect(css).toMatch(/\.secao--escura \.acoes \.btn--primario\s*\{[^}]*background:\s*var\(--amarelo\)/)
    expect(css).toMatch(/\.secao--escura \.acoes \.btn--primario\s*\{[^}]*color:\s*var\(--tinta\)/)
  })
  it('o hover mantém o texto escuro e o sombreado azul do hero', () => {
    expect(css).toMatch(/\.secao--escura \.acoes \.btn--primario:hover\s*\{[^}]*box-shadow/)
  })
})
