import { describe, it, expect } from 'vitest'
import { montarMensagem, urlEnvio } from '../src/lib/whatsapp.js'

const dados = {
  nome: 'Ana Souza',
  insta: '@ana.tattoo',
  tipo: 'Tatuador(a) autônomo(a)',
  estilo: 'fineline',
  cidade: 'São Paulo/SP',
  dor: 'Agenda irregular',
  telefone: '11999998888',
  referencias: ['@ref.um', '@ref.dois', '@ref.tres'],
  faturamento: 'De R$ 3.001 a R$ 6.000',
}

describe('montarMensagem (CF-02)', () => {
  it('a 1ª linha pede o Raio-X do Posicionamento', () => {
    expect(montarMensagem(dados).split('\n')[0]).toBe('Oi! Quero meu Raio-X do Posicionamento.')
  })
  it('lista os perfis do mercado na mensagem, sem dizer que serão analisados (F2c)', () => {
    const m = montarMensagem(dados)
    expect(m).toContain('Perfis do meu mercado: @ref.um, @ref.dois, @ref.tres')
    expect(m).not.toMatch(/analisar/i)
  })
  it('inclui o faturamento mensal entre a cidade e o incômodo', () => {
    const m = montarMensagem(dados)
    expect(m).toContain('Faturamento mensal: De R$ 3.001 a R$ 6.000')
    expect(m.indexOf('Cidade:')).toBeLessThan(m.indexOf('Faturamento mensal:'))
    expect(m.indexOf('Faturamento mensal:')).toBeLessThan(m.indexOf('Maior incômodo:'))
  })
  it('traz todos os campos do Raio-X', () => {
    const m = montarMensagem(dados)
    for (const v of [
      'Ana Souza',
      '@ana.tattoo',
      'Tatuador(a) autônomo(a)',
      'fineline',
      'São Paulo/SP',
      'Agenda irregular',
      '11999998888',
    ])
      expect(m).toContain(v)
    expect(m).toMatch(/Raio-X/)
  })
  it('registra o artigo de origem quando existe', () => {
    expect(montarMensagem(dados, 'agenda-cheia-tatuador')).toContain('agenda-cheia-tatuador')
    expect(montarMensagem(dados)).not.toMatch(/Vim pelo artigo/)
  })
})

describe('urlEnvio (CF-02, CI-05)', () => {
  it('com número monta wa.me com a mensagem codificada', () => {
    const r = urlEnvio(dados, { numero: '5511999999999' })
    expect(r.tipo).toBe('whatsapp')
    expect(r.url.startsWith('https://wa.me/5511999999999?text=')).toBe(true)
    expect(r.url).toContain(encodeURIComponent('São Paulo'))
    expect(r.url).not.toContain(' ')
  })
  it('codifica interrogação e acentos', () => {
    const r = urlEnvio({ ...dados, estilo: 'old school?' }, { numero: '5511999999999' })
    expect(r.url).toContain('old%20school%3F')
  })
  it('sem número devolve copiar + direct do Instagram', () => {
    const r = urlEnvio(dados, { numero: '' })
    expect(r.tipo).toBe('copiar')
    expect(r.url).toBe('https://ig.me/m/mktnapele')
    expect(r.mensagem).toContain('Ana Souza')
  })
})
