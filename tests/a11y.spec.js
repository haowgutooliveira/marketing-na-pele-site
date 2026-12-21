import { describe, it, expect, beforeEach } from 'vitest'
import axe from 'axe-core'
import { abrir } from './helpers.js'
import { statSync } from 'node:fs'

beforeEach(() => {
  document.body.innerHTML = ''
})

const rotas = [
  '/',
  '/raio-x',
  '/diagnostico',
  '/metodo',
  '/blog',
  '/blog/pilar/agenda',
  '/blog/agenda-cheia-tatuador',
  '/privacidade',
  '/obrigado',
]

describe('acessibilidade (CF-14)', () => {
  for (const r of rotas) {
    it(`axe sem violações em ${r}`, async () => {
      await abrir(r)
      const res = await axe.run(document.body, {
        rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
      })
      expect(res.violations.map((v) => `${v.id}: ${v.nodes[0]?.html?.slice(0, 80)}`)).toEqual([])
    })
  }
})

describe('peso da landing (CF-14)', () => {
  it('CSS do site fica abaixo de 66 KB (limite subido para a UI do blog e a legibilidade dos heros)', () => {
    expect(statSync('src/assets/main.css').size).toBeLessThan(66 * 1024)
  })
})
