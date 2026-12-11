import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { MODULOS, validarPagina } from '../src/lib/paginas.js'
import { negocio } from '../src/data/negocio.js'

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
  // Módulos de seção (Secao*) têm regra de negócio: ficam em src/components/secoes, fora do kit base/.
  it('todo módulo registrado existe como componente (Secao* em secoes/, o resto em base/)', () => {
    for (const nome of Object.keys(MODULOS)) {
      const pasta = nome.startsWith('Secao') ? 'secoes' : 'base'
      expect(existsSync(`src/components/${pasta}/${nome}.vue`), nome).toBe(true)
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

describe('lib/paginas — campo obrigatório ausente ou tipo errado (CI-06)', () => {
  const comData = (i, data) => {
    const json = paginaValida()
    json.components[i] = { ...json.components[i], data }
    return json
  }

  it('campo obrigatório ausente acusa arquivo, índice e campo', () => {
    const json = comData(1, { texto: 'Só o texto.' })
    expect(() => validarPagina(json, 'sobre.json')).toThrow('sobre.json › components[1] › titulo ausente')
  })
  it('data ausente com campo obrigatório acusa o primeiro campo que falta', () => {
    const json = paginaValida()
    json.components[2] = { component: 'PassosNumerados' }
    expect(() => validarPagina(json, 'sobre.json')).toThrow('sobre.json › components[2] › itens ausente')
  })
  it('texto obrigatório vazio ou só com espaços conta como ausente', () => {
    const json = comData(1, { titulo: '   ', texto: 'Ok.' })
    expect(() => validarPagina(json, 'sobre.json')).toThrow('sobre.json › components[1] › titulo vazio')
  })
  it('data que não é objeto acusa o campo data', () => {
    expect(() => validarPagina(comData(3, ['x']), 'sobre.json')).toThrow(
      'sobre.json › components[3] › data deve ser objeto',
    )
    expect(() => validarPagina(comData(3, null), 'sobre.json')).toThrow(
      'sobre.json › components[3] › data deve ser objeto',
    )
  })
  it.each([
    [1, { titulo: 42, texto: 'x' }, 'titulo deve ser texto'],
    [1, { titulo: 'x', texto: ['a'] }, 'texto deve ser markdown'],
    [0, { titulo: 'x', nivel: '1', imagem: { src: '/fotos/06.jpg', alt: 'a' } }, 'nivel deve ser numero'],
    [0, { titulo: 'x', imagem: { src: '/fotos/06.jpg', alt: 'a' }, cta: 'Fale' }, 'cta deve ser objeto'],
    [0, { titulo: 'x', imagem: { src: '/fotos/06.jpg', alt: 'a' }, cta: [] }, 'cta deve ser objeto'],
    [2, { itens: { titulo: 'x' } }, 'itens deve ser lista'],
    [0, { titulo: 'x', imagem: '/fotos/06.jpg' }, 'imagem deve ser imagem'],
  ])('components[%i] com tipo errado acusa o campo (%j)', (i, data, msg) => {
    expect(() => validarPagina(comData(i, data), 'sobre.json')).toThrow(`sobre.json › components[${i}] › ${msg}`)
  })
  it('imagem sem alt (e sem decorativa) é recusada; decorativa passa', () => {
    const semAlt = comData(0, { titulo: 'x', imagem: { src: '/fotos/06.jpg' } })
    expect(() => validarPagina(semAlt, 'sobre.json')).toThrow(
      'sobre.json › components[0] › imagem precisa de src e alt (ou decorativa: true)',
    )
    const decorativa = comData(0, { titulo: 'x', imagem: { src: '/fotos/06.jpg', decorativa: true } })
    expect(() => validarPagina(decorativa, 'sobre.json')).not.toThrow()
  })
  it('numero aceita só número finito', () => {
    const json = comData(0, { titulo: 'x', nivel: Number.NaN, imagem: { src: '/fotos/06.jpg', alt: 'a' } })
    expect(() => validarPagina(json, 'sobre.json')).toThrow('sobre.json › components[0] › nivel deve ser numero')
  })
  it('campo opcional ausente ou null não acusa erro', () => {
    const json = comData(0, { titulo: 'x', apoio: null, imagem: { src: '/fotos/06.jpg', alt: 'a' } })
    expect(() => validarPagina(json, 'sobre.json')).not.toThrow()
  })
  it('booleano aceita só true/false', () => {
    MODULOS.__Teste = { campos: { ativo: { tipo: 'booleano', obrigatorio: true } } }
    try {
      const base = paginaValida()
      const ok = { ...base, components: [{ component: '__Teste', data: { ativo: false } }] }
      expect(() => validarPagina(ok, 'x.json')).not.toThrow()
      const errado = { ...base, components: [{ component: '__Teste', data: { ativo: 'sim' } }] }
      expect(() => validarPagina(errado, 'x.json')).toThrow('x.json › components[0] › ativo deve ser booleano')
    } finally {
      delete MODULOS.__Teste
    }
  })
})

describe('lib/paginas — página sem seo ou sem módulos (CI-07)', () => {
  it('seo ausente acusa o arquivo', () => {
    const json = paginaValida()
    delete json.seo
    expect(() => validarPagina(json, 'sobre.json')).toThrow('sobre.json › seo ausente')
  })
  it('seo que não é objeto é recusado', () => {
    expect(() => validarPagina({ ...paginaValida(), seo: 'Sobre' }, 'sobre.json')).toThrow(
      'sobre.json › seo deve ser objeto',
    )
  })
  it('components vazio acusa o arquivo', () => {
    expect(() => validarPagina({ ...paginaValida(), components: [] }, 'sobre.json')).toThrow(
      'sobre.json › components vazio',
    )
  })
  it('components ausente ou que não é lista é recusado', () => {
    const semComponents = paginaValida()
    delete semComponents.components
    expect(() => validarPagina(semComponents, 'sobre.json')).toThrow('sobre.json › components ausente')
    expect(() => validarPagina({ ...paginaValida(), components: {} }, 'sobre.json')).toThrow(
      'sobre.json › components deve ser lista',
    )
  })
  it('JSON que não é objeto é recusado sem quebrar com TypeError', () => {
    expect(() => validarPagina([], 'sobre.json')).toThrow('sobre.json › a página deve ser um objeto')
    expect(() => validarPagina(null, 'sobre.json')).toThrow('sobre.json › a página deve ser um objeto')
  })
  it('item de components que não é objeto acusa o índice', () => {
    const json = paginaValida()
    json.components[1] = 'ModuloStage'
    expect(() => validarPagina(json, 'sobre.json')).toThrow('sobre.json › components[1] › deve ser objeto')
  })
})

describe('lib/paginas — marcadores {{negocio.campo}} (CF-21, CI-09)', () => {
  const comTexto = (texto) => {
    const json = paginaValida()
    json.components[1].data.texto = texto
    return json
  }
  it('marcador permitido vira o valor atual de negocio.js, em qualquer nível do data', () => {
    const json = comTexto('Entregamos em {{negocio.prazoDiagnostico}}.')
    json.components[2].data.itens[0].texto = 'Resposta em até {{ negocio.prazoRaioX }}'
    const { modulos } = validarPagina(json, 'diagnostico.json')
    expect(modulos[1].props.texto).toBe(`Entregamos em ${negocio.prazoDiagnostico}.`)
    expect(modulos[2].props.itens[0].texto).toBe(`Resposta em até ${negocio.prazoRaioX}`)
  })
  it('não altera o JSON original (o marcador continua no arquivo)', () => {
    const json = comTexto('Em {{negocio.prazoRaioX}}')
    validarPagina(json, 'diagnostico.json')
    expect(json.components[1].data.texto).toBe('Em {{negocio.prazoRaioX}}')
  })
  it('marcador inexistente quebra a validação com arquivo, índice e marcador', () => {
    expect(() => validarPagina(comTexto('Em {{negocio.prazoX}}'), 'diagnostico.json')).toThrow(
      'diagnostico.json › components[1] › marcador {{negocio.prazoX}} não existe',
    )
  })
  it('campo de negocio.js fora da lista permitida também é recusado', () => {
    expect(() => validarPagina(comTexto('{{negocio.whatsapp}}'), 'diagnostico.json')).toThrow(
      'marcador {{negocio.whatsapp}} não existe',
    )
    expect(() => validarPagina(comTexto('{{negocio.toString}}'), 'diagnostico.json')).toThrow(
      'marcador {{negocio.toString}} não existe',
    )
  })
  it('chaves soltas que não são marcador de negocio ficam como texto', () => {
    const { modulos } = validarPagina(comTexto('Use {{ outra.coisa }} e {chave}'), 'diagnostico.json')
    expect(modulos[1].props.texto).toBe('Use {{ outra.coisa }} e {chave}')
  })
})

describe('lib/paginas — JSON-LD por nome permitido (CF-18)', () => {
  it('seo.jsonld aceita nomes de schema permitidos', () => {
    const json = { ...paginaValida(), seo: { ...paginaValida().seo, jsonld: ['organizacao'] } }
    expect(validarPagina(json, 'home.json').seo.jsonld).toEqual(['organizacao'])
  })
  it('schema desconhecido ou jsonld que não é lista é recusado', () => {
    const com = (jsonld) => ({ ...paginaValida(), seo: { ...paginaValida().seo, jsonld } })
    expect(() => validarPagina(com(['pessoa']), 'home.json')).toThrow('home.json › seo › jsonld "pessoa" não existe')
    expect(() => validarPagina(com('organizacao'), 'home.json')).toThrow('home.json › seo › jsonld deve ser lista')
  })
})
