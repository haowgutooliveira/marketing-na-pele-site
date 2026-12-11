// Valida as páginas por JSON (src/content/paginas/*.json) no Node: conteúdo (lib/paginas.js) e fotos citadas.
// Roda no início do dev/build pelo plugin `mnp-paginas` do vite.config.js e, no dev, a cada JSON salvo.
// Uso avulso: `node scripts/paginas.js`.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { ErroPagina, validarPagina } from '../src/lib/paginas.js'

const RAIZ = resolve(import.meta.dirname, '..')
export const DIR_PAGINAS = join(RAIZ, 'src/content/paginas')
const DIR_PUBLIC = join(RAIZ, 'public')

// Percorre `data` e devolve [caminho, valor] de toda string que aponta para /fotos/...
function fotosCitadas(valor, caminho = '') {
  if (typeof valor === 'string') return valor.startsWith('/fotos/') ? [[caminho, valor]] : []
  if (Array.isArray(valor)) return valor.flatMap((v, i) => fotosCitadas(v, `${caminho}[${i}]`))
  if (valor && typeof valor === 'object') {
    return Object.entries(valor).flatMap(([k, v]) => fotosCitadas(v, caminho ? `${caminho}.${k}` : k))
  }
  return []
}

function conferirFotos(json, arquivo, publicDir) {
  json.components.forEach((item, i) => {
    for (const [campo, src] of fotosCitadas(item.data)) {
      if (!existsSync(join(publicDir, src))) {
        throw new ErroPagina(arquivo, `components[${i}]`, `${campo}: ${src} não existe em public/`)
      }
    }
  })
}

function lerJson(caminho, arquivo) {
  try {
    return JSON.parse(readFileSync(caminho, 'utf-8'))
  } catch (e) {
    throw new ErroPagina(arquivo, `JSON inválido (${e.message})`)
  }
}

function validarArquivo(caminho, publicDir) {
  const arquivo = basename(caminho)
  const json = lerJson(caminho, arquivo)
  const pagina = validarPagina(json, arquivo)
  conferirFotos(json, arquivo, publicDir)
  return pagina
}

const ehPagina = (dir, f) => f.endsWith('.json') && statSync(join(dir, f)).isFile()

// Valida todas as páginas da pasta (ordem de nome). Pasta inexistente = nenhuma página ainda.
export function validarPaginas({ dir = DIR_PAGINAS, publicDir = DIR_PUBLIC } = {}) {
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => ehPagina(dir, f))
    .sort()
    .map((f) => validarArquivo(join(dir, f), publicDir))
}

export function pluginPaginas({ dir = DIR_PAGINAS, publicDir = DIR_PUBLIC } = {}) {
  return {
    name: 'mnp-paginas',
    buildStart() {
      try {
        const n = validarPaginas({ dir, publicDir }).length
        this.info(`[paginas] ${n} ${n === 1 ? 'página válida' : 'páginas válidas'}`)
      } catch (e) {
        this.error(e.message)
      }
    },
    handleHotUpdate({ file, server }) {
      if (dirname(file) !== dir || !file.endsWith('.json')) return
      try {
        validarArquivo(file, publicDir)
      } catch (e) {
        server.config.logger.error(`[paginas] ${e.message}`)
        server.ws.send({ type: 'error', err: { message: e.message, stack: '', plugin: 'mnp-paginas' } })
      }
    },
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const n = validarPaginas().length
  console.log(`[paginas] ${n} página(s) válida(s)`)
}
