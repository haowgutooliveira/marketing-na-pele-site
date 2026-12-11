import { describe, it, expect } from 'vitest'
import { negocio, temWhatsapp } from '../src/data/negocio.js'

describe('negocio (CF-01)', () => {
  it('expõe o @ e o direct do Instagram', () => {
    expect(negocio.instagramHandle).toBe('@mktnapele')
    expect(negocio.instagramDm).toBe('https://ig.me/m/mktnapele')
  })
  it('expõe os prazos do Raio-X e do Diagnóstico', () => {
    expect(negocio.prazoRaioX).toBe('3 dias úteis')
    expect(negocio.prazoDiagnostico).toBe('10 dias úteis')
  })
  it('o número oficial está configurado e é válido', () => {
    expect(negocio.whatsapp).toBe('5511917420822')
    expect(temWhatsapp(negocio)).toBe(true)
  })
  it('sem número configurado, temWhatsapp é falso (CI-05)', () => {
    expect(temWhatsapp({ whatsapp: '' })).toBe(false)
  })
  it('aceita número só com dígitos, DDI 55 + DDD + número', () => {
    expect(temWhatsapp({ whatsapp: '5511999999999' })).toBe(true)
    expect(temWhatsapp({ whatsapp: '551133334444' })).toBe(true)
  })
  it('rejeita número com letras, símbolos ou curto', () => {
    expect(temWhatsapp({ whatsapp: '+55 (11) 99999-9999' })).toBe(false)
    expect(temWhatsapp({ whatsapp: '1199' })).toBe(false)
  })
})
