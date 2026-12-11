import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { MODULOS, validarPagina } from '../src/lib/paginas.js'

const paginaValida = () => ({
  seo: { titulo: 'Sobre | Marketing na Pele', descricao: 'Quem somos.', caminho: '/sobre' },
  components: [
    {
      component: 'ModuloStage',
      data: { titulo: 'Sobre', nivel: 1, imagem: { src: '/fotos/06.jpg', alt: 'Braço tatuado' } },
    },
    { component: 'ModuloTextoCompleto', data: { titulo: 'História', texto: 'Um **estúdio** de dados.' } },
    { component: 'PassosNumerados', data: { itens: [{ titulo: 'Diagnóstico', texto: 'Olhamos seus dados.' }] } },
    { component: 'BannerCta', data: { titulo: 'Bora?', foto: '/fotos/06.jpg' } },
  ],
})

describe('lib/paginas — registro de módulos (CF-10)', () => {
  it('registra os módulos genéricos e os wrappers do kit', () => {
    expect(Object.keys(MODULOS)).toEqual(
      expect.arrayContaining([
        'ModuloStage',
        'ModuloTextoCompleto',
        'ModuloTextoImagem',
        'ModuloImagem',
        'MuralDores',
        'PassosNumerados',
        'BannerCta',
      ]),
    )
  })
  it('todo módulo registrado existe como componente em src/components/base', () => {
    for (const nome of Object.keys(MODULOS)) {
      expect(existsSync(`src/components/base/${nome}.vue`), nome).toBe(true)
    }
  })
  it('cada módulo declara seus campos com tipo e se é obrigatório', () => {
    for (const [nome, { campos }] of Object.entries(MODULOS)) {
      expect(Object.keys(campos).length, nome).toBeGreaterThan(0)
      for (const def of Object.values(campos)) {
        expect(['texto', 'markdown', 'numero', 'booleano', 'imagem', 'lista', 'objeto']).toContain(def.tipo)
        expect(typeof def.obrigatorio).toBe('boolean')
      }
    }
  })
  it('campos obrigatórios batem com os componentes (ex.: imagem do Stage, itens dos Passos)', () => {
    expect(MODULOS.ModuloStage.campos.titulo.obrigatorio).toBe(true)
    expect(MODULOS.ModuloStage.campos.imagem).toEqual({ tipo: 'imagem', obrigatorio: true })
    expect(MODULOS.ModuloStage.campos.apoio.obrigatorio).toBe(false)
    expect(MODULOS.PassosNumerados.campos.itens).toEqual({ tipo: 'lista', obrigatorio: true })
    expect(MODULOS.ModuloImagem.campos.legenda.obrigatorio).toBe(false)
  })
})

describe('lib/paginas — validarPagina com JSON válido (CF-10)', () => {
  it('aceita o JSON e devolve arquivo, seo e a lista normalizada na mesma ordem', () => {
    const r = validarPagina(paginaValida(), 'sobre.json')
    expect(r.arquivo).toBe('sobre.json')
    expect(r.seo).toEqual({ titulo: 'Sobre | Marketing na Pele', descricao: 'Quem somos.', caminho: '/sobre' })
    expect(r.modulos.map((m) => m.componente)).toEqual([
      'ModuloStage',
      'ModuloTextoCompleto',
      'PassosNumerados',
      'BannerCta',
    ])
  })
  it('cada item normalizado tem chave única e estável e props = data', () => {
    const r = validarPagina(paginaValida(), 'sobre.json')
    expect(r.modulos[0]).toEqual({
      chave: '0-ModuloStage',
      componente: 'ModuloStage',
      props: { titulo: 'Sobre', nivel: 1, imagem: { src: '/fotos/06.jpg', alt: 'Braço tatuado' } },
    })
    expect(new Set(r.modulos.map((m) => m.chave)).size).toBe(r.modulos.length)
  })
  it('data ausente vira props vazias quando o módulo não tem campo obrigatório', () => {
    MODULOS.__Teste = { campos: { opcional: { tipo: 'texto', obrigatorio: false } } }
    try {
      const json = { ...paginaValida(), components: [{ component: '__Teste' }] }
      expect(validarPagina(json, 'x.json').modulos[0].props).toEqual({})
    } finally {
      delete MODULOS.__Teste
    }
  })
  it('não altera o JSON recebido', () => {
    const json = paginaValida()
    const copia = structuredClone(json)
    validarPagina(json, 'sobre.json')
    expect(json).toEqual(copia)
  })
})

describe('lib/paginas — módulo desconhecido (CI-05)', () => {
  it('acusa arquivo, índice e nome do módulo que não existe', () => {
    const json = paginaValida()
    json.components[2] = { component: 'ModuloX', data: {} }
    expect(() => validarPagina(json, 'home.json')).toThrow('home.json › components[2] › "ModuloX" não existe')
  })
  it('component ausente acusa o campo que falta', () => {
    const json = paginaValida()
    json.components[0] = { data: { titulo: 'x' } }
    expect(() => validarPagina(json, 'home.json')).toThrow('home.json › components[0] › component ausente')
  })
  it('nome herdado de Object (ex.: "toString") não passa como módulo', () => {
    const json = paginaValida()
    json.components[1] = { component: 'toString', data: {} }
    expect(() => validarPagina(json, 'home.json')).toThrow('home.json › components[1] › "toString" não existe')
  })
  it('o erro é do tipo ErroPagina, para o plugin e os testes distinguirem', async () => {
    const { ErroPagina } = await import('../src/lib/paginas.js')
    const json = paginaValida()
    json.components[0] = { component: 'ModuloX' }
    expect(() => validarPagina(json, 'home.json')).toThrow(ErroPagina)
  })
})
