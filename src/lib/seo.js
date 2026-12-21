import { negocio } from '../data/negocio.js'

export const montarUrl = ({ site, base }, caminho) => {
  const p = caminho.split('?')[0].replace(/\/$/, '')
  return `${site}${base}${p}/`
}

// Imagem de compartilhamento (gerada por scripts/og.js em public/og/): URL absoluta, como os robôs das redes exigem.
export const urlImagemOg = ({ site, base }, nome = 'padrao') => `${site}${base}/og/${nome}.jpg`

export const schemaOrganizacao = (cfg) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: negocio.nome,
  url: montarUrl(cfg, '/'),
  sameAs: [negocio.instagram],
  description: 'Marketing de performance Para tatuadores, body piercers e estúdios de tatuagem de tatuagem.',
})

export const schemaArtigo = (a, cfg) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.titulo,
  description: a.resumo,
  datePublished: a.data,
  author: { '@type': 'Person', name: 'Guto Oliveira' },
  publisher: { '@type': 'Organization', name: negocio.nome },
  mainEntityOfPage: montarUrl(cfg, `/blog/${a.slug}`),
  ...(a.imagem ? { image: a.imagem } : {}),
})

export const schemaFaq = (faq = []) =>
  faq.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.pergunta,
          acceptedAnswer: { '@type': 'Answer', text: f.resposta },
        })),
      }
    : null

export const schemaBreadcrumb = (itens, cfg) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: itens.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.texto,
    item: montarUrl(cfg, it.caminho),
  })),
})
