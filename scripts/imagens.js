// Gera o manifesto (src/data/imagens.json) e as variações AVIF/WebP em public/_img/.
// Uso: `node scripts/imagens.js` (também roda no início do dev/build pelo plugin do vite.config.js).
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'
import { FORMATOS, caminhoVariante, larguras } from '../src/lib/imagens.js'

const RAIZ = resolve(import.meta.dirname, '..')
const PUBLIC = join(RAIZ, 'public')
export const ARQUIVO_MANIFESTO = join(RAIZ, 'src/data/imagens.json')

function listar(dir, base) {
  return readdirSync(dir)
    .sort()
    .flatMap((f) => {
      const p = join(dir, f)
      if (statSync(p).isDirectory()) return listar(p, `${base}/${f}`)
      return /\.(jpe?g|png|webp)$/i.test(f) ? [`${base}/${f}`] : []
    })
}

async function gerarVariantes(src, largura0) {
  const origem = join(PUBLIC, src)
  const mtime = statSync(origem).mtimeMs
  let geradas = 0
  for (const largura of larguras(largura0)) {
    for (const formato of FORMATOS) {
      const destino = join(PUBLIC, caminhoVariante(src, largura, formato))
      if (existsSync(destino) && statSync(destino).mtimeMs >= mtime) continue
      mkdirSync(dirname(destino), { recursive: true })
      await sharp(origem)
        .resize({ width: largura })
        .toFormat(formato, { quality: formato === 'avif' ? 55 : 75 })
        .toFile(destino)
      geradas++
    }
  }
  return geradas
}

function salvarManifesto(manifesto) {
  const json = `${JSON.stringify(manifesto, null, 2)}\n`
  const atual = existsSync(ARQUIVO_MANIFESTO) ? readFileSync(ARQUIVO_MANIFESTO, 'utf-8') : ''
  if (json !== atual) writeFileSync(ARQUIVO_MANIFESTO, json)
}

export async function gerarImagens({ variantes = true, log = null } = {}) {
  const fotos = listar(join(PUBLIC, 'fotos'), '/fotos')
  const manifesto = {}
  let geradas = 0
  for (const src of fotos) {
    const { width: w, height: h } = await sharp(join(PUBLIC, src)).metadata()
    manifesto[src] = { w, h }
    if (variantes) geradas += await gerarVariantes(src, w)
  }
  salvarManifesto(manifesto)
  log?.(`[imagens] ${fotos.length} fotos, ${geradas} variações geradas`)
  return manifesto
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await gerarImagens({ log: console.log })
}
