import { describe, it, expect } from 'vitest'
import {
  normalizarInsta,
  normalizarTelefone,
  mascararTelefone,
  validar,
  adicionarReferencia,
  MIN_REFERENCIAS,
  MAX_REFERENCIAS,
  TIPOS,
  DORES,
  FATURAMENTOS,
  foraDoPerfil,
} from '../src/lib/raioxForm.js'

const ok = {
  nome: 'Ana Souza',
  insta: '@ana.tattoo',
  tipo: TIPOS[0],
  estilo: 'fineline',
  cidade: 'São Paulo/SP',
  dor: DORES[0],
  telefone: '(11) 99999-8888',
  referencias: ['@ref.um', '@ref.dois', '@ref.tres'],
  faturamento: 'De R$ 3.001 a R$ 6.000',
  consentimento: true,
}

describe('normalizarInsta (CF-03, CI-02)', () => {
  it('acrescenta a arroba quando falta', () => expect(normalizarInsta('seu.perfil')).toBe('@seu.perfil'))
  it('mantém quem já tem arroba e tira espaços das pontas', () =>
    expect(normalizarInsta('  @ana_tattoo ')).toBe('@ana_tattoo'))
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

describe('mascararTelefone', () => {
  it('CF-01: celular ganha a máscara (DD) 9 9999 9999 a cada dígito', () => {
    expect(mascararTelefone('')).toBe('')
    expect(mascararTelefone('1')).toBe('(1')
    expect(mascararTelefone('11')).toBe('(11')
    expect(mascararTelefone('119')).toBe('(11) 9')
    expect(mascararTelefone('1199999')).toBe('(11) 9 9999')
    expect(mascararTelefone('11999998888')).toBe('(11) 9 9999 8888')
  })
  it('CF-02: fixo (3º dígito diferente de 9) usa (DD) 9999 9999', () => {
    expect(mascararTelefone('113333')).toBe('(11) 3333')
    expect(mascararTelefone('1133334444')).toBe('(11) 3333 4444')
  })
  it('CF-03: ignora tudo que não é dígito', () => {
    expect(mascararTelefone('(11) 99999-8888')).toBe('(11) 9 9999 8888')
    expect(mascararTelefone('abc')).toBe('')
    expect(mascararTelefone('1a1')).toBe('(11')
  })
  it('CF-04: remove o DDI 55 de número colado', () => {
    expect(mascararTelefone('+55 11 99999-8888')).toBe('(11) 9 9999 8888')
    expect(mascararTelefone('5511999998888')).toBe('(11) 9 9999 8888')
    expect(mascararTelefone('551133334444')).toBe('(11) 3333 4444')
  })
  it('CI-01: descarta dígitos excedentes (11 no celular, 10 no fixo)', () => {
    expect(mascararTelefone('119999988889')).toBe('(11) 9 9999 8888')
    expect(mascararTelefone('11333344445')).toBe('(11) 3333 4444')
  })
  it('CI-02: digitando, 55 é DDD (RS) e não DDI', () => {
    expect(mascararTelefone('559999999999', { permitirDDI: false })).toBe('(55) 9 9999 9999')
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

describe('perfis de referência (3 a 8)', () => {
  it('limites: mínimo 3, máximo 8', () => {
    expect(MIN_REFERENCIAS).toBe(3)
    expect(MAX_REFERENCIAS).toBe(8)
  })
  it('adiciona normalizando (arroba, link, espaços)', () => {
    expect(adicionarReferencia([], 'ref.um').lista).toEqual(['@ref.um'])
    expect(adicionarReferencia(['@a'], ' https://instagram.com/ref.dois/ ').lista).toEqual(['@a', '@ref.dois'])
  })
  it('vazio não adiciona e não acusa erro', () => {
    const r = adicionarReferencia(['@a'], '  ')
    expect(r).toEqual({ lista: ['@a'], erro: '' })
  })
  it('rejeita @ inválido com mensagem', () => {
    const r = adicionarReferencia([], 'perfil inválido!!')
    expect(r.lista).toEqual([])
    expect(r.erro).toMatch(/válido/i)
  })
  it('rejeita repetido, sem diferenciar maiúsculas', () => {
    const r = adicionarReferencia(['@ref.um'], '@REF.UM')
    expect(r.lista).toEqual(['@ref.um'])
    expect(r.erro).toMatch(/já/i)
  })
  it('rejeita o 9º perfil', () => {
    const oito = Array.from({ length: 8 }, (_, i) => `@p${i}`)
    const r = adicionarReferencia(oito, '@p9')
    expect(r.lista).toHaveLength(8)
    expect(r.erro).toMatch(/8/)
  })
  it('validar exige ao menos 3 referências', () => {
    const r = validar({ ...ok, referencias: ['@a', '@b'] })
    expect(r.ok).toBe(false)
    expect(r.erros.referencias).toMatch(/3/)
  })
  it('F2c: o erro do mínimo fala em perfis do mercado, não em referências', () => {
    expect(validar({ ...ok, referencias: ['@a'] }).erros.referencias).toBe(
      'Informe pelo menos 3 perfis do seu mercado (de 3 a 8).',
    )
  })
  it('validar rejeita mais de 8 e devolve as referências normalizadas', () => {
    expect(validar({ ...ok, referencias: Array.from({ length: 9 }, (_, i) => `@p${i}`) }).erros.referencias).toMatch(
      /8/,
    )
    expect(validar({ ...ok, referencias: ['a', 'b', 'c'] }).dados.referencias).toEqual(['@a', '@b', '@c'])
  })
})

describe('F3-CF-03: triagem pela faixa de faturamento', () => {
  it('só a faixa mais baixa fica fora do perfil do Raio-X', () => {
    expect(foraDoPerfil(FATURAMENTOS[0])).toBe(true)
    for (const f of FATURAMENTOS.slice(1)) expect(foraDoPerfil(f)).toBe(false)
  })
  it('valor vazio ou desconhecido não cai na triagem', () => {
    expect(foraDoPerfil('')).toBe(false)
    expect(foraDoPerfil(undefined)).toBe(false)
    expect(foraDoPerfil('qualquer coisa')).toBe(false)
  })
})

describe('faixa de faturamento mensal (CF-16, CI-13)', () => {
  it('são 5 faixas contínuas, na ordem', () => {
    expect(FATURAMENTOS).toEqual([
      'Até R$ 3.000',
      'De R$ 3.001 a R$ 6.000',
      'De R$ 6.001 a R$ 10.000',
      'De R$ 10.001 a R$ 15.000',
      'Acima de R$ 15.000',
    ])
  })
  it('cada faixa da lista é aceita', () => {
    for (const f of FATURAMENTOS) expect(validar({ ...ok, faturamento: f }).ok).toBe(true)
  })
  it('vazio gera erro no campo', () => {
    const r = validar({ ...ok, faturamento: '' })
    expect(r.ok).toBe(false)
    expect(r.erros.faturamento).toMatch(/faturamento/i)
  })
  it('valor fora da lista é recusado', () => {
    expect(validar({ ...ok, faturamento: 'R$ 1 milhão' }).erros.faturamento).toBeTruthy()
  })
  it('devolve a faixa nos dados', () => expect(validar(ok).dados.faturamento).toBe('De R$ 3.001 a R$ 6.000'))
})

describe('validar com a lista do Google (CF-07)', () => {
  const local = {
    cidade: 'Santos - SP',
    cidade_nome: 'Santos',
    uf: 'SP',
    place_id: 'ChIJsantos',
    latitude: -23.9,
    longitude: -46.3,
  }
  it('lista ativa e sem escolha: erro pedindo para escolher na lista', () => {
    const r = validar({ ...ok, cidade: 'Santos' }, { exigirLista: true })
    expect(r.ok).toBe(false)
    expect(r.erros.cidade).toBe('Escolha a sua cidade na lista.')
  })
  it('lista ativa e cidade escolhida: passa e devolve o local', () => {
    const r = validar({ ...ok, cidade: 'Santos - SP', local }, { exigirLista: true })
    expect(r.ok).toBe(true)
    expect(r.dados.local).toEqual(local)
  })
  it('lista inativa (fallback): texto livre continua valendo, local nulo', () => {
    const r = validar({ ...ok, cidade: 'Santos SP' }, { exigirLista: false })
    expect(r.ok).toBe(true)
    expect(r.dados.local).toBeNull()
  })
  it('cidade vazia continua com a mensagem original, mesmo com lista ativa', () => {
    expect(validar({ ...ok, cidade: '' }, { exigirLista: true }).erros.cidade).toBe('Informe a sua cidade e estado.')
  })
  it('sem o segundo argumento o comportamento antigo se mantém', () => {
    expect(validar({ ...ok, cidade: 'qualquer' }).ok).toBe(true)
  })
})

describe('Etapas do formulário (spec raio-x-nova-ui, CF-01 e CF-02)', async () => {
  const { ETAPAS, etapaDoCampo, validarEtapa } = await import('../src/lib/raioxForm.js')
  it('CF-01: três etapas com nome, e cada campo pertence a uma', () => {
    expect(ETAPAS.map((e) => e.nome)).toEqual(['Seu perfil', 'Seu mercado', 'Contato'])
    for (const c of ['nome', 'insta', 'tipo', 'estilo']) expect(etapaDoCampo(c)).toBe(1)
    for (const c of ['cidade', 'referencias', 'faturamento', 'dor']) expect(etapaDoCampo(c)).toBe(2)
    for (const c of ['telefone', 'consentimento']) expect(etapaDoCampo(c)).toBe(3)
  })
  it('CF-02: validarEtapa devolve só os erros dos campos daquela etapa', () => {
    const r1 = validarEtapa({}, 1)
    expect(Object.keys(r1.erros).sort()).toEqual(['estilo', 'insta', 'nome', 'tipo'])
    expect(r1.ok).toBe(false)
    const ok1 = validarEtapa({ nome: 'Ana', insta: 'ana.tattoo', tipo: TIPOS[0], estilo: 'fineline' }, 1)
    expect(ok1).toEqual({ ok: true, erros: {} })
    expect(Object.keys(validarEtapa({}, 3).erros).sort()).toEqual(['consentimento', 'telefone'])
  })
  it('CF-02: na etapa 2 a regra da cidade na lista continua valendo', () => {
    const r = validarEtapa({ cidade: 'Santos' }, 2, { exigirLista: true })
    expect(r.erros.cidade).toMatch(/lista/i)
  })
})
