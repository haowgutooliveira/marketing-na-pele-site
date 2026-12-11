// Imagens responsivas geradas no build (no espírito do nuxt-booster do gp-vue-boilerplate).
// As variações ficam em public/_img/ (gitignored) e são geradas por scripts/imagens.js.
export const LARGURAS = [480, 960, 1440, 1920]
export const FORMATOS = ['avif', 'webp']

/** Larguras a gerar para uma foto com `original` px: nunca amplia. */
export function larguras(original) {
  const menores = LARGURAS.filter((l) => l < original)
  return original < LARGURAS.at(-1) ? [...menores, original] : LARGURAS
}

/** `/fotos/dor/a.jpg` → `/_img/fotos/dor/a-960.avif` */
export const caminhoVariante = (src, largura, formato) =>
  `/_img/${src.replace(/^\//, '').replace(/\.[^.]+$/, '')}-${largura}.${formato}`

export const srcsetDe = (src, original, formato, prefixar) =>
  larguras(original)
    .map((l) => `${prefixar(caminhoVariante(src, l, formato))} ${l}w`)
    .join(', ')
