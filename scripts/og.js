// Gera as imagens de compartilhamento (Open Graph / Twitter, 1200x630) em public/og/.
// Uma por artigo (a capa do artigo, recortada) mais a padrão, usada nas demais páginas.
// Uso: `node scripts/og.js` (também roda no início do dev/build pelo plugin do vite.config.js).
import { existsSync, mkdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'
import { FOTO_ARTIGO, FOTO_HERO } from '../src/data/fotos.js'

const RAIZ = resolve(import.meta.dirname, '..')
const PUBLIC = join(RAIZ, 'public')
export const OG = { largura: 1200, altura: 630 }

/** nome do arquivo (sem extensão) → foto de origem */
export const fontesOg = () => ({
  padrao: FOTO_HERO.trabalho.src,
  ...Object.fromEntries(Object.entries(FOTO_ARTIGO).map(([slug, f]) => [slug, f.src])),
})

export async function gerarOg({ log = null } = {}) {
  const pasta = join(PUBLIC, 'og')
  mkdirSync(pasta, { recursive: true })
  let geradas = 0
  for (const [nome, src] of Object.entries(fontesOg())) {
    const origem = join(PUBLIC, src)
    const destino = join(pasta, `${nome}.jpg`)
    if (existsSync(destino) && statSync(destino).mtimeMs >= statSync(origem).mtimeMs) continue
    await sharp(origem)
      .resize(OG.largura, OG.altura, { fit: 'cover', position: sharp.strategy.attention })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(destino)
    geradas++
  }
  log?.(`[og] ${geradas} imagens de compartilhamento geradas`)
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await gerarOg({ log: console.log })
}
