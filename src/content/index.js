import { lerArtigo } from '../lib/blog.js'

const brutos = import.meta.glob('./blog/*.md', { query: '?raw', import: 'default', eager: true })

export const artigos = Object.values(brutos)
  .map((raw) => {
    const a = lerArtigo(raw)
    return { ...a.meta, minutos: a.minutos, html: a.html, toc: a.toc, faq: a.faq }
  })
  .sort((x, y) => String(y.data).localeCompare(String(x.data)) || x.slug.localeCompare(y.slug))

export const artigoPorSlug = (slug) => artigos.find((a) => a.slug === slug)

// Só aceita o slug de um artigo que existe: o resto é ignorado (evita injeção pela URL).
export const origemValida = (de) => (typeof de === 'string' && artigoPorSlug(de) ? de : '')
