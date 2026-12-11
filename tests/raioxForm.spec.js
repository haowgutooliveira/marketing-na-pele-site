import { describe, it, expect } from 'vitest'
import { normalizarInsta, normalizarTelefone, validar, TIPOS, DORES } from '../src/lib/raioxForm.js'

const ok = { nome: 'Ana Souza', insta: '@ana.tattoo', tipo: TIPOS[0], estilo: 'fineline', cidade: 'São Paulo/SP', dor: DORES[0], telefone: '(11) 99999-8888', consentimento: true }

describe('normalizarInsta (CF-03, CI-02)', () => {
  it('acrescenta a arroba quando falta', () => expect(normalizarInsta('seu.perfil')).toBe('@seu.perfil'))
  it('mantém quem já tem arroba e tira espaços das pontas', () => expect(normalizarInsta('  @ana_tattoo ')).toBe('@ana_tattoo'))
  it('extrai o usuário de um link do Instagram', () => {
    expect(normalizarInsta('https://www.instagram.com/ana.tattoo/')).toBe('@ana.tattoo')
    expect(normalizarInsta('instagram.com/ana.tattoo?igsh=abc')).toBe('@ana.tattoo')
  })
  it('vazio continua vazio', () => expect(normalizarInsta('   ')).toBe(''))
})

describe('normalizarTelefone (CI-03)', () => {
  it('aceita celular e fixo com DDD, com ou sem máscara', () => {
    expect(normalizarTelefone('(11) 99999-8888')).toBe('11999998888')
    expect(normalizarTelefone('1133334444')).toBe('1133334444')
  })
  it('remove o DDI 55 quando vem junto', () => expect(normalizarTelefone('+55 11 99999-8888')).toBe('11999998888'))
  it('devolve vazio para número sem DDD, curto ou com letras', () => {
    expect(normalizarTelefone('99999-8888')).toBe('')
    expect(normalizarTelefone('abc')).toBe('')
  })
})

describe('validar (CI-01 a CI-04)', () => {
  it('dados completos passam e voltam normalizados', () => {
    const r = validar(ok)
    expect(r.ok).toBe(true)
    expect(r.dados.telefone).toBe('11999998888')
    expect(r.dados.insta).toBe('@ana.tattoo')
  })
  it('campo vazio gera erro identificando o campo', () => {
    const r = validar({ ...ok, nome: '', cidade: '' })
    expect(r.ok).toBe(false)
    expect(Object.keys(r.erros)).toEqual(['nome', 'cidade'])
    expect(r.erros.nome).toMatch(/nome/i)
  })
  it('@ inválido explica como corrigir', () => {
    const r = validar({ ...ok, insta: 'ana tattoo!!' })
    expect(r.erros.insta).toMatch(/@seuperfil/)
  })
  it('telefone sem DDD explica o que falta', () => {
    const r = validar({ ...ok, telefone: '99999-8888' })
    expect(r.erros.telefone).toMatch(/DDD/)
  })
  it('sem consentimento bloqueia (CI-04)', () => {
    const r = validar({ ...ok, consentimento: false })
    expect(r.ok).toBe(false)
    expect(r.erros.consentimento).toBeTruthy()
  })
  it('tipo e incômodo fora da lista são rejeitados', () => {
    const r = validar({ ...ok, tipo: 'qualquer', dor: 'x' })
    expect(Object.keys(r.erros)).toEqual(['tipo', 'dor'])
  })
})
