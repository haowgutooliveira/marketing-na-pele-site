import { describe, it, expect, beforeEach } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { track, lerConsentimento, salvarConsentimento, carregarTerceiros, gtmNoscript } from '../src/lib/tracking.js'

let win, doc
beforeEach(() => {
  win = {}
  doc = document.implementation.createHTMLDocument('t')
})

describe('tracking (GTM)', () => {
  it('track coloca o evento no dataLayer', () => {
    track('clique_cta', { posicao: 'meio' }, win)
    expect(win.dataLayer).toEqual([{ event: 'clique_cta', posicao: 'meio' }])
  })
  it('consentimento é salvo e lido', () => {
    const store = new Map()
    const s = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }
    expect(lerConsentimento(s)).toBe(null)
    salvarConsentimento(s, 'aceito')
    expect(lerConsentimento(s)).toBe('aceito')
  })
  it('valor desconhecido de consentimento vira nulo', () => {
    expect(lerConsentimento({ getItem: () => 'talvez' })).toBe(null)
  })
  it('com ID e consentimento carrega o GTM com init padrão (CF-01)', () => {
    const w = {}
    const r = carregarTerceiros({ gtmId: 'GTM-N5MCNSMK', doc, win: w })
    expect(r).toEqual(['gtm'])
    const s = doc.querySelector('script[data-mnp="gtm"]')
    expect(s.async).toBe(true)
    expect(s.src).toBe('https://www.googletagmanager.com/gtm.js?id=GTM-N5MCNSMK')
    expect(w.dataLayer[0]).toMatchObject({ event: 'gtm.js' })
    expect(typeof w.dataLayer[0]['gtm.start']).toBe('number')
  })
  it('preserva eventos já enfileirados no dataLayer (CF-02)', () => {
    const w = {}
    track('page_view', { pagina: '/' }, w)
    carregarTerceiros({ gtmId: 'GTM-N5MCNSMK', doc, win: w })
    expect(w.dataLayer[0]).toEqual({ event: 'page_view', pagina: '/' })
    expect(w.dataLayer[1]).toMatchObject({ event: 'gtm.js' })
  })
  it('não duplica o GTM em chamadas repetidas (CF-03)', () => {
    const w = {}
    carregarTerceiros({ gtmId: 'GTM-N5MCNSMK', doc, win: w })
    carregarTerceiros({ gtmId: 'GTM-N5MCNSMK', doc, win: w })
    expect(doc.querySelectorAll('script[data-mnp="gtm"]').length).toBe(1)
    expect(w.dataLayer.filter((e) => e.event === 'gtm.js').length).toBe(1)
  })
  it('ignora ga4Id e pixelId: só o GTM é carregado (CF-05)', () => {
    const r = carregarTerceiros({
      ga4Id: 'G-ABC',
      pixelId: '123',
      gtmId: 'GTM-N5MCNSMK',
      consentimento: 'aceito',
      doc,
      win: {},
    })
    expect(r).toEqual(['gtm'])
    expect(doc.querySelector('script[data-mnp="ga4"]')).toBe(null)
    expect(doc.querySelector('script[data-mnp="pixel"]')).toBe(null)
  })
  it.each(['recusado', null, 'aceito'])('carrega o GTM independente do consentimento %j (CF-07)', (consentimento) => {
    const r = carregarTerceiros({ gtmId: 'GTM-N5MCNSMK', consentimento, doc, win: {} })
    expect(r).toEqual(['gtm'])
    expect(doc.querySelectorAll('script[data-mnp="gtm"]').length).toBe(1)
  })
  it('sem ID não carrega nada, mesmo com consentimento (CI-02)', () => {
    expect(carregarTerceiros({ gtmId: '', doc, win: {} })).toEqual([])
    expect(carregarTerceiros({ gtmId: undefined, doc, win: {} })).toEqual([])
    expect(doc.querySelectorAll('script').length).toBe(0)
  })
  it.each(['<script>', 'GTM-', 'abc', 'GTM-AB CD', 'GTM-abc123', 'GTM-N5MCNSMK"><x'])(
    'ID inválido %j não carrega (CI-03)',
    (gtmId) => {
      expect(carregarTerceiros({ gtmId, doc, win: {} })).toEqual([])
      expect(doc.querySelectorAll('script').length).toBe(0)
    },
  )
  it('sem doc (SSG) retorna vazio sem erro (CI-04)', () => {
    expect(carregarTerceiros({ gtmId: 'GTM-N5MCNSMK' })).toEqual([])
  })
})

describe('gtmNoscript (CF-04, CI-05)', () => {
  it('gera o iframe noscript do GTM', () => {
    const h = gtmNoscript('GTM-N5MCNSMK')
    expect(h).toContain('<noscript>')
    expect(h).toContain('https://www.googletagmanager.com/ns.html?id=GTM-N5MCNSMK')
  })
  it('ID vazio ou inválido devolve vazio', () => {
    expect(gtmNoscript('')).toBe('')
    expect(gtmNoscript(undefined)).toBe('')
    expect(gtmNoscript('x')).toBe('')
    expect(gtmNoscript('GTM-"><b')).toBe('')
  })
})

describe('configuração e privacidade (CF-05, CF-06)', () => {
  const ler = (p) => readFileSync(resolve(p), 'utf-8')
  it('deploy e .env.example usam VITE_GTM_ID e não GA4/Pixel', () => {
    const deploy = ler('.github/workflows/deploy.yml')
    expect(deploy).toContain('VITE_GTM_ID')
    expect(deploy).not.toMatch(/VITE_GA4_ID|VITE_META_PIXEL_ID/)
    expect(ler('.env.example')).toContain('VITE_GTM_ID')
  })
  it('App.vue carrega o GTM no mount sem depender do consentimento (CF-07)', () => {
    const app = ler('src/App.vue')
    expect(app).not.toMatch(/lerConsentimento|@escolha/)
  })
  it('App.vue lê só VITE_GTM_ID', () => {
    const app = ler('src/App.vue')
    expect(app).toContain('VITE_GTM_ID')
    expect(app).not.toMatch(/VITE_GA4_ID|VITE_META_PIXEL_ID/)
  })
  it('Privacidade diz que o GTM carrega sempre e que o aviso não o bloqueia (CF-08)', () => {
    const txt = ler('src/content/paginas/privacidade.json')
    expect(txt).toContain('Google Tag Manager')
    expect(txt).not.toMatch(/só se você aceitar/)
    expect(txt).toMatch(/mesmo se você recusar/)
  })
})
