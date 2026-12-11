// Páginas montadas por JSON (src/content/paginas/*.json): registro de módulos e validação.
// Formato inspirado no content/pages do gp-vue-boilerplate (Grabarz & Partner, MIT). Ver THIRD_PARTY_NOTICES.md.
//
// { "seo": { ... }, "components": [ { "component": "ModuloStage", "data": { ... } }, ... ] }
//
// Este arquivo é JavaScript puro (sem importar .vue) para rodar também no Node, no plugin do Vite que valida
// os JSON no início do dev/build. O mapeamento nome → componente fica no PaginaModular.vue.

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
}

// Erro de conteúdo: a mensagem aponta `arquivo › components[i] › campo` para quem edita o JSON.
export class ErroPagina extends Error {
  constructor(...caminho) {
    super(caminho.join(' › '))
    this.name = 'ErroPagina'
  }
}

const existe = (nome) => typeof nome === 'string' && Object.hasOwn(MODULOS, nome)

function validarModulo(item, i, arquivo) {
  const onde = `components[${i}]`
  if (item.component === undefined) throw new ErroPagina(arquivo, onde, 'component ausente')
  if (!existe(item.component)) throw new ErroPagina(arquivo, onde, `"${item.component}" não existe`)
}

// Valida a página e devolve { arquivo, seo, modulos: [{ chave, componente, props }] }, na ordem do JSON.
export function validarPagina(json, arquivo) {
  json.components.forEach((item, i) => validarModulo(item, i, arquivo))
  const modulos = json.components.map((item, i) => ({
    chave: `${i}-${item.component}`,
    componente: item.component,
    props: structuredClone(item.data ?? {}),
  }))
  return { arquivo, seo: structuredClone(json.seo), modulos }
}
