// Páginas reais em src/content/paginas: válidas e de fato renderizadas pelo PaginaModular.
// A lista cresce a cada tela migrada (CF-14 a CF-18).
import { describe, it, expect, beforeEach } from 'vitest'
import { validarPaginas } from '../scripts/paginas.js'
import PaginaModular from '../src/components/PaginaModular.vue'
import { abrir } from './helpers.js'

const MIGRADAS = [
  {
    arquivo: 'home.json',
    rota: '/',
    stage: true,
    modulos: [
      'SecaoHeroAgenda',
      'SecaoDores',
      'SecaoCausa',
      'SecaoDiferenciais',
      'SecaoCaminho',
      'SecaoArtigosDestaque',
      'SecaoFaq',
      'SecaoCtaFinal',
    ],
  },
  {
    arquivo: 'metodo.json',
    rota: '/metodo',
    modulos: [
      'SecaoHeroCamadas',
      'SecaoComparar',
      'SecaoCausa',
      'SecaoFases',
      'SecaoJornadaAbas',
      'SecaoDiferenciais',
      'SecaoCaminho',
      'SecaoFaq',
      'SecaoCtaFinal',
    ],
    stage: true,
  },
  {
    arquivo: 'diagnostico.json',
    rota: '/diagnostico',
    stage: true,
    modulos: [
      'SecaoHeroDocumento',
      'SecaoDuvidas',
      'SecaoLinhaPassos',
      'SecaoParaQuem',
      'SecaoFases',
      'SecaoFaq',
      'SecaoCtaFinal',
    ],
  },
  { arquivo: 'privacidade.json', rota: '/privacidade', modulos: ['SecaoLeitura'] },
  { arquivo: 'obrigado.json', rota: '/obrigado', modulos: ['SecaoLeitura'] },
  { arquivo: '404.json', rota: '/404', modulos: ['SecaoLeitura'] },
]

beforeEach(() => {
  document.body.innerHTML = ''
  document.head.innerHTML = ''
})

describe('Páginas por JSON reais', () => {
  const paginas = () => Object.fromEntries(validarPaginas().map((p) => [p.arquivo, p]))

  // Layout do gp-vue-boilerplate: a tela abre com o Stage (foto cheia + H1 sobreposto), não com o topo antigo.
  for (const { rota } of MIGRADAS.filter((m) => m.stage)) {
    it(`${rota} abre com o Stage do template e o H1 dentro dele`, async () => {
      const w = await abrir(rota)
      const primeira = w.find('main').element.querySelector('section')
      expect(primeira.classList.contains('modulo-stage')).toBe(true)
      expect(w.findAll('main h1')).toHaveLength(1)
      expect(primeira.querySelector('h1')).not.toBeNull()
    })
  }

  for (const { arquivo, rota, modulos } of MIGRADAS) {
    it(`${arquivo} é válido e tem os módulos esperados`, () => {
      const p = paginas()[arquivo]
      expect(p, `${arquivo} não encontrado`).toBeDefined()
      expect(p.seo.caminho).toBe(rota)
      expect(p.modulos.map((m) => m.componente)).toEqual(modulos)
    })
    it(`${rota} é renderizada pelo PaginaModular a partir de ${arquivo}`, async () => {
      const w = await abrir(rota)
      expect(w.findComponent(PaginaModular).exists()).toBe(true)
      expect(w.findComponent(PaginaModular).props('pagina').arquivo).toBe(arquivo)
    })
  }
})
