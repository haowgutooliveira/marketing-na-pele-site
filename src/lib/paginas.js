// Páginas montadas por JSON (src/content/paginas/*.json): registro de módulos e validação.
// Formato inspirado no content/pages do gp-vue-boilerplate (Grabarz & Partner, MIT). Ver THIRD_PARTY_NOTICES.md.
//
// { "seo": { ... }, "components": [ { "component": "ModuloStage", "data": { ... } }, ... ] }
//
// Este arquivo é JavaScript puro (sem importar .vue) para rodar também no Node, no plugin do Vite que valida
// os JSON no início do dev/build. O mapeamento nome → componente fica no PaginaModular.vue.

import { imagemValida, textoPreenchido } from './modulos.js'
import { negocio } from '../data/negocio.js'

const campo = (tipo, obrigatorio = false) => ({ tipo, obrigatorio })

export const MODULOS = {
  // módulos genéricos vindos do template
  ModuloStage: {
    campos: {
      titulo: campo('texto', true),
      nivel: campo('numero'),
      rotulo: campo('texto'),
      destaque: campo('texto'),
      apoio: campo('texto'),
      imagem: campo('imagem', true),
      cta: campo('objeto'),
      link: campo('objeto'),
    },
  },
  ModuloTextoCompleto: {
    campos: { titulo: campo('texto', true), texto: campo('markdown', true), fundo: campo('texto') },
  },
  ModuloTextoImagem: {
    campos: {
      titulo: campo('texto', true),
      texto: campo('markdown', true),
      imagem: campo('imagem', true),
      lado: campo('texto'),
      link: campo('objeto'),
    },
  },
  ModuloImagem: { campos: { imagem: campo('imagem', true), legenda: campo('texto') } },

  // wrappers do kit (props de conteúdo; HeroEscuro usa slots e entra pelos módulos de seção)
  MuralDores: { campos: { frases: campo('lista', true), intervalo: campo('numero') } },
  PassosNumerados: { campos: { itens: campo('lista', true) } },
  BannerCta: {
    campos: {
      titulo: campo('texto', true),
      foto: campo('texto', true),
      texto: campo('texto'),
      origem: campo('texto'),
      posicao: campo('texto'),
      nota: campo('texto'),
    },
  },

  // módulos de seção: seções com regra de negócio (src/components/secoes), vindas das telas escritas à mão
  SecaoJornada: {
    campos: { titulo: campo('texto', true), etapas: campo('lista', true), cta: campo('objeto', true) },
  },
  SecaoComparar: {
    campos: { frase: campo('texto', true), fraseDestaque: campo('texto', true), colunas: campo('lista', true) },
  },
  SecaoTextoEscuro: { campos: { titulo: campo('texto', true), texto: campo('texto', true), cta: campo('objeto') } },
  SecaoFaq: { campos: { titulo: campo('texto', true), perguntas: campo('lista', true) } },
  SecaoMural: {
    campos: {
      titulo: campo('texto', true),
      destaque: campo('texto', true),
      lead: campo('texto', true),
      frases: campo('lista', true),
    },
  },
  SecaoArtigosDestaque: {
    campos: { titulo: campo('texto', true), link: campo('objeto', true), quantidade: campo('numero', true) },
  },
  SecaoLeitura: {
    campos: {
      titulo: campo('texto', true),
      lead: campo('texto'),
      blocos: campo('lista'),
      lista: campo('objeto'),
      botao: campo('objeto'),
    },
  },
  // módulos da Home nova (docs/specs/home-nova-ui.md)
  SecaoHeroAgenda: {
    campos: {
      titulo: campo('texto', true),
      nivel: campo('numero'),
      rotulo: campo('texto'),
      destaque: campo('texto'),
      apoio: campo('texto'),
      imagem: campo('imagem', true),
      cta: campo('objeto'),
      link: campo('objeto'),
      selos: campo('lista'),
      agenda: campo('objeto'), // opcional: o Hero da Home abre só com a promessa (sem calendário)
    },
  },
  SecaoDores: {
    campos: {
      titulo: campo('texto', true),
      destaque: campo('texto', true),
      lead: campo('texto', true),
      frases: campo('lista', true),
    },
  },
  SecaoCausa: {
    campos: {
      rotulo: campo('texto'),
      titulo: campo('texto', true),
      texto: campo('texto', true),
      cta: campo('objeto'),
      itens: campo('lista'),
      fecho: campo('texto'),
    },
  },
  SecaoDiferenciais: {
    campos: {
      rotulo: campo('texto'),
      titulo: campo('texto', true),
      lead: campo('texto'),
      itens: campo('lista', true),
      sem: campo('objeto'),
    },
  },
  SecaoCaminho: {
    campos: {
      rotulo: campo('texto'),
      titulo: campo('texto', true),
      passos: campo('lista', true),
      nota: campo('texto'),
      fundo: campo('texto'),
    },
  },
  // módulos da /metodo nova (docs/specs/metodo-nova-ui.md)
  SecaoHeroCamadas: {
    campos: {
      titulo: campo('texto', true),
      nivel: campo('numero'),
      rotulo: campo('texto'),
      destaque: campo('texto'),
      apoio: campo('texto'),
      imagem: campo('imagem', true),
      cta: campo('objeto'),
      link: campo('objeto'),
      camadas: campo('lista', true),
    },
  },
  SecaoFases: {
    campos: { rotulo: campo('texto'), titulo: campo('texto', true), itens: campo('lista', true) },
  },
  SecaoJornadaAbas: {
    campos: {
      rotulo: campo('texto'),
      titulo: campo('texto', true),
      lead: campo('texto'),
      etapas: campo('lista', true),
    },
  },
  // módulos da /diagnostico nova (docs/specs/diagnostico-nova-ui.md)
  SecaoHeroDocumento: {
    campos: {
      titulo: campo('texto', true),
      nivel: campo('numero'),
      rotulo: campo('texto'),
      destaque: campo('texto'),
      apoio: campo('texto'),
      imagem: campo('imagem', true),
      cta: campo('objeto'),
      link: campo('objeto'),
      selos: campo('lista'),
      documento: campo('objeto', true),
    },
  },
  SecaoDuvidas: {
    campos: {
      rotulo: campo('texto'),
      titulo: campo('texto', true),
      lead: campo('texto'),
      duvidas: campo('lista', true),
    },
  },
  SecaoLinhaPassos: {
    campos: {
      rotulo: campo('texto'),
      titulo: campo('texto', true),
      destaque: campo('texto'),
      lead: campo('texto'),
      passos: campo('lista', true),
    },
  },
  SecaoParaQuem: {
    campos: {
      rotulo: campo('texto'),
      titulo: campo('texto', true),
      sim: campo('objeto', true),
      nao: campo('objeto', true),
    },
  },
  SecaoCtaFinal: {
    campos: {
      rotulo: campo('texto'),
      foto: campo('texto', true),
      titulo: campo('texto', true),
      destaque: campo('texto'),
      texto: campo('texto', true),
      cta: campo('objeto', true),
    },
  },
}

// Erro de conteúdo: a mensagem aponta `arquivo › components[i] › campo` para quem edita o JSON.
export class ErroPagina extends Error {
  constructor(...caminho) {
    super(caminho.join(' › '))
    this.name = 'ErroPagina'
  }
}

const existe = (nome) => typeof nome === 'string' && Object.hasOwn(MODULOS, nome)

const ehObjeto = (v) => typeof v === 'object' && v !== null && !Array.isArray(v)

const TIPOS = {
  texto: (v) => typeof v === 'string',
  markdown: (v) => typeof v === 'string',
  numero: (v) => typeof v === 'number' && Number.isFinite(v),
  booleano: (v) => typeof v === 'boolean',
  imagem: ehObjeto,
  lista: Array.isArray,
  objeto: ehObjeto,
}

function validarCampo(nome, def, valor, erro) {
  if (valor === undefined || valor === null) {
    if (def.obrigatorio) erro(`${nome} ausente`)
    return
  }
  if (!TIPOS[def.tipo](valor)) erro(`${nome} deve ser ${def.tipo}`)
  if (def.obrigatorio && typeof valor === 'string' && !textoPreenchido(valor)) erro(`${nome} vazio`)
  if (def.tipo === 'imagem' && !imagemValida(valor)) erro(`${nome} precisa de src e alt (ou decorativa: true)`)
}

// Marcadores {{negocio.campo}} nos textos do JSON: só campos desta lista, com o valor atual de data/negocio.js.
export const MARCADORES_NEGOCIO = ['nome', 'instagramHandle', 'prazoRaioX', 'prazoDiagnostico']
const MARCADOR = /\{\{\s*negocio\.(\w+)\s*\}\}/g

function resolverMarcadores(valor, erro) {
  if (typeof valor === 'string') {
    return valor.replace(MARCADOR, (_, nome) => {
      if (!MARCADORES_NEGOCIO.includes(nome)) erro(`marcador {{negocio.${nome}}} não existe`)
      return negocio[nome]
    })
  }
  if (Array.isArray(valor)) return valor.map((v) => resolverMarcadores(v, erro))
  if (ehObjeto(valor))
    return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, resolverMarcadores(v, erro)]))
  return valor
}

function validarModulo(item, i, arquivo) {
  const onde = `components[${i}]`
  const erro = (msg) => {
    throw new ErroPagina(arquivo, onde, msg)
  }
  if (!ehObjeto(item)) erro('deve ser objeto')
  if (item.component === undefined) erro('component ausente')
  if (!existe(item.component)) erro(`"${item.component}" não existe`)
  const data = item.data === undefined ? {} : item.data
  if (!ehObjeto(data)) erro('data deve ser objeto')
  for (const [nome, def] of Object.entries(MODULOS[item.component].campos)) {
    validarCampo(nome, def, data[nome], erro)
  }
  return resolverMarcadores(data, erro)
}

// JSON-LD por nome: o JSON não executa função, então cita o schema por nome (montado em PaginaModular.vue).
export const SCHEMAS_JSONLD = ['organizacao']

function validarJsonld(jsonld, erro) {
  if (jsonld === undefined) return
  if (!Array.isArray(jsonld)) erro('jsonld deve ser lista')
  for (const nome of jsonld) if (!SCHEMAS_JSONLD.includes(nome)) erro(`jsonld "${nome}" não existe`)
}

// Valida a página e devolve { arquivo, seo, modulos: [{ chave, componente, props }] }, na ordem do JSON.
export function validarPagina(json, arquivo) {
  const erro = (msg) => {
    throw new ErroPagina(arquivo, msg)
  }
  if (!ehObjeto(json)) erro('a página deve ser um objeto')
  if (json.seo === undefined || json.seo === null) erro('seo ausente')
  if (!ehObjeto(json.seo)) erro('seo deve ser objeto')
  validarJsonld(json.seo.jsonld, (msg) => erro(`seo › ${msg}`))
  if (json.components === undefined || json.components === null) erro('components ausente')
  if (!Array.isArray(json.components)) erro('components deve ser lista')
  if (json.components.length === 0) erro('components vazio')
  const modulos = json.components.map((item, i) => ({
    chave: `${i}-${item.component}`,
    componente: item.component,
    props: validarModulo(item, i, arquivo),
  }))
  return { arquivo, seo: structuredClone(json.seo), modulos }
}
