import { useHead } from '@unhead/vue'
import { montarUrl } from '../lib/seo.js'

export const cfgSeo = {
  site: (import.meta.env.VITE_SITE_URL || 'https://haowgutooliveira.github.io').replace(/\/$/, ''),
  base: (import.meta.env.BASE_URL || '/').replace(/\/$/, ''),
}

export function useSeo({ titulo, descricao, caminho = '/', noindex = false, jsonld = [], tipo = 'website' }) {
  const url = montarUrl(cfgSeo, caminho)
  useHead({
    title: titulo,
    meta: [
      { name: 'description', content: descricao },
      { name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow' },
      { property: 'og:title', content: titulo },
      { property: 'og:description', content: descricao },
      { property: 'og:type', content: tipo },
      { property: 'og:url', content: url },
      { property: 'og:locale', content: 'pt_BR' },
    ],
    link: [{ rel: 'canonical', href: url }],
    script: jsonld.filter(Boolean).map((j) => ({ type: 'application/ld+json', innerHTML: JSON.stringify(j) })),
  })
}
