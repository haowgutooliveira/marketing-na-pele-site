import { useHead } from '@unhead/vue'
import { montarUrl } from '../lib/seo.js'

export const cfgSeo = {
  site: (import.meta.env.VITE_SITE_URL || 'https://haowgutooliveira.github.io').replace(/\/$/, ''),
  base: (import.meta.env.BASE_URL || '/').replace(/\/$/, ''),
}

// `opcoes` pode ser uma função (reativa), para páginas que trocam de conteúdo sem trocar de componente
export function useSeo(opcoes) {
  useHead(() => montarHead(typeof opcoes === 'function' ? opcoes() : opcoes))
}

function montarHead({ titulo, descricao, caminho = '/', noindex = false, jsonld = [], tipo = 'website' }) {
  const url = montarUrl(cfgSeo, caminho)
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
    ],
    link: [{ rel: 'canonical', href: url }],
    script: jsonld.filter(Boolean).map((j) => ({ type: 'application/ld+json', innerHTML: JSON.stringify(j) })),
  }
}
