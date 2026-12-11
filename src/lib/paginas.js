// Páginas montadas por JSON (src/content/paginas/*.json): registro de módulos e validação.
// Formato inspirado no content/pages do gp-vue-boilerplate (Grabarz & Partner, MIT). Ver THIRD_PARTY_NOTICES.md.
//
// { "seo": { ... }, "components": [ { "component": "ModuloStage", "data": { ... } }, ... ] }
//
// Este arquivo é JavaScript puro (sem importar .vue) para rodar também no Node, no plugin do Vite que valida
// os JSON no início do dev/build. O mapeamento nome → componente fica no PaginaModular.vue.

import { imagemValida, textoPreenchido } from './modulos.js'

const campo = (tipo, obrigatorio = false) => ({ tipo, obrigatorio })

export const MODULOS = {
  // módulos genéricos vindos do template
  ModuloStage: {
    campos: {
      titulo: campo('texto', true),
      nivel: campo('numero'),
      apoio: campo('texto'),
      imagem: campo('imagem', true),
      cta: campo('objeto'),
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
    },
  },

  // módulos de seção: uma seção das telas escritas à mão, com HTML idêntico ao golden
  SecaoSobre: {
    campos: {
      rotulo: campo('texto', true),
      titulo: campo('texto', true),
      foto: campo('imagem', true),
      lead: campo('texto', true),
      texto: campo('texto', true),
      trajetoria: campo('lista'),
      cta: campo('objeto', true),
    },
  },
  SecaoMetodoTopo: {
    campos: {
      rotulo: campo('texto', true),
      titulo: campo('texto', true),
      lead: campo('texto', true),
      foto: campo('imagem', true),
      subtitulo: campo('texto', true),
      passos: campo('lista', true),
    },
  },
  SecaoJornada: {
    campos: { titulo: campo('texto', true), etapas: campo('lista', true), cta: campo('objeto', true) },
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
}

// Valida a página e devolve { arquivo, seo, modulos: [{ chave, componente, props }] }, na ordem do JSON.
export function validarPagina(json, arquivo) {
  const erro = (msg) => {
    throw new ErroPagina(arquivo, msg)
  }
  if (!ehObjeto(json)) erro('a página deve ser um objeto')
  if (json.seo === undefined || json.seo === null) erro('seo ausente')
  if (!ehObjeto(json.seo)) erro('seo deve ser objeto')
  if (json.components === undefined || json.components === null) erro('components ausente')
  if (!Array.isArray(json.components)) erro('components deve ser lista')
  if (json.components.length === 0) erro('components vazio')
  json.components.forEach((item, i) => validarModulo(item, i, arquivo))
  const modulos = json.components.map((item, i) => ({
    chave: `${i}-${item.component}`,
    componente: item.component,
    props: structuredClone(item.data ?? {}),
  }))
  return { arquivo, seo: structuredClone(json.seo), modulos }
}
