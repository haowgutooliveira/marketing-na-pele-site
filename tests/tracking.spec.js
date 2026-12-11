import { describe, it, expect, beforeEach } from 'vitest'
import { track, lerConsentimento, salvarConsentimento, carregarTerceiros } from '../src/lib/tracking.js'

let win, doc
beforeEach(() => {
  win = {}
  doc = document.implementation.createHTMLDocument('t')
})

describe('tracking (CF-04, CI-09, CI-10)', () => {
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
  it('com IDs e consentimento carrega GA4 e Pixel', () => {
    const r = carregarTerceiros({ ga4Id: 'G-ABC', pixelId: '123', consentimento: 'aceito', doc })
    expect(r).toEqual(['ga4', 'pixel'])
    expect(doc.querySelectorAll('script').length).toBeGreaterThanOrEqual(2)
  })
  it('consentimento recusado ou ausente não carrega nada (CI-09)', () => {
    expect(carregarTerceiros({ ga4Id: 'G-ABC', pixelId: '123', consentimento: 'recusado', doc })).toEqual([])
    expect(carregarTerceiros({ ga4Id: 'G-ABC', pixelId: '123', consentimento: null, doc })).toEqual([])
    expect(doc.querySelectorAll('script').length).toBe(0)
  })
  it('sem IDs não carrega nada, mesmo com consentimento (CI-10)', () => {
    expect(carregarTerceiros({ ga4Id: '', pixelId: undefined, consentimento: 'aceito', doc })).toEqual([])
    expect(doc.querySelectorAll('script').length).toBe(0)
  })
  it('não duplica scripts em chamadas repetidas', () => {
    carregarTerceiros({ ga4Id: 'G-ABC', consentimento: 'aceito', doc })
    carregarTerceiros({ ga4Id: 'G-ABC', consentimento: 'aceito', doc })
    expect(doc.querySelectorAll('script[data-mnp="ga4"]').length).toBe(1)
  })
})
