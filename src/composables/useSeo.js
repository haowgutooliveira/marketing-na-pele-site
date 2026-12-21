import { useHead } from '@unhead/vue'
import { montarUrl, urlImagemOg } from '../lib/seo.js'

export const cfgSeo = {
  site: (import.meta.env.VITE_SITE_URL || 'https://haowgutooliveira.github.io').replace(/\/$/, ''),
  base: (import.meta.env.BASE_URL || '/').replace(/\/$/, ''),
}

// `opcoes` pode ser uma função (reativa), para páginas que trocam de conteúdo sem trocar de componente
export function useSeo(opcoes) {
  useHead(() => montarHead(typeof opcoes === 'function' ? opcoes() : opcoes))
}

export function montarHead({
  titulo,
  descricao,
  caminho = '/',
  noindex = false,
  jsonld = [],
  tipo = 'website',
  imagem = 'padrao', // nome do arquivo em public/og/ (sem .jpg)
  imagemAlt = 'Marketing na Pele: marketing para tatuadores e estúdios de tatuagem',
  publicadoEm,
}) {
  const url = montarUrl(cfgSeo, caminho)
  const img = urlImagemOg(cfgSeo, imagem)
  return {
    title: titulo,
    meta: [
      { name: 'description', content: descricao },
      { name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow' },
      { property: 'og:title', content: titulo },
      { property: 'og:description', content: descricao },
      { property: 'og:type', content: tipo },
      { property: 'og:url', content: url },
      { property: 'og:locale', content: 'pt_BR' },
      { property: 'og:site_name', content: 'Marketing na Pele' },
      { property: 'og:image', content: img },
      { property: 'og:image:secure_url', content: img },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: imagemAlt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: titulo },
      { name: 'twitter:description', content: descricao },
      { name: 'twitter:image', content: img },
      { name: 'twitter:image:alt', content: imagemAlt },
      ...(publicadoEm ? [{ property: 'article:published_time', content: publicadoEm }] : []),
    ],
    link: [{ rel: 'canonical', href: url }],
    script: jsonld.filter(Boolean).map((j) => ({ type: 'application/ld+json', innerHTML: JSON.stringify(j) })),
  }
}
