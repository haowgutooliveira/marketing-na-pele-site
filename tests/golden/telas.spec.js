// Golden: HTML do <main> e metadados de cada tela que vira página por JSON.
// Garante que lint, imagens e migração para JSON não mudam o que o visitante vê.
import { describe, it, expect, beforeEach } from 'vitest'
import { abrir } from '../helpers.js'

beforeEach(() => {
  document.body.innerHTML = ''
  document.head.innerHTML = ''
  window.dataLayer = []
})

export const TELAS = ['/', '/sobre', '/metodo', '/diagnostico', '/privacidade', '/obrigado', '/404']

const meta = () => ({
  title: document.title,
  description: document.head.querySelector('meta[name="description"]')?.getAttribute('content') ?? null,
  canonical: document.head.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
  robots: document.head.querySelector('meta[name="robots"]')?.getAttribute('content') ?? null,
  jsonld: [...document.head.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
})

describe('Golden das telas', () => {
  for (const tela of TELAS) {
    it(`HTML e metadados de ${tela} não mudam`, async () => {
      const w = await abrir(tela)
      expect(w.find('main').html()).toMatchSnapshot('main')
      expect(meta()).toMatchSnapshot('head')
    })
  }
})
