import MarkdownIt from 'markdown-it'
import manifesto from '../data/imagens.json'
import { FORMATOS, srcsetDe } from './imagens.js'
import { comBase } from './base.js'

const md = new MarkdownIt({ html: false, linkify: true })

export const slugify = (t) =>
  t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

// ids nos títulos h2/h3 (âncoras do índice)
md.core.ruler.push('ids_titulos', (state) => {
  state.tokens.forEach((t, i) => {
    if (t.type === 'heading_open' && (t.tag === 'h2' || t.tag === 'h3'))
      t.attrSet('id', slugify(state.tokens[i + 1].content))
  })
})

// Imagem no texto: ![alt](/fotos/x.jpg "legenda") vira <figure><picture> (AVIF/WebP do manifesto) com legenda.
// Foto fora do manifesto cai num <img> simples; sem alt a imagem é recusada (acessibilidade).
const SIZES_CORPO = '(min-width: 900px) 720px, 100vw'
md.renderer.rules.image = (tokens, i) => {
  const t = tokens[i]
  const src = t.attrGet('src') || ''
  const alt = t.content
  if (!alt) throw new Error(`Imagem ${src}: o texto alternativo é obrigatório`)
  const info = manifesto[src]
  const legenda = t.attrGet('title')
  const img = `<img src="${md.utils.escapeHtml(comBase(src))}" alt="${md.utils.escapeHtml(alt)}"${
    info ? ` width="${info.w}" height="${info.h}"` : ''
  } loading="lazy" decoding="async">`
  const fontes = info
    ? FORMATOS.map(
        (f) => `<source type="image/${f}" srcset="${srcsetDe(src, info.w, f, comBase)}" sizes="${SIZES_CORPO}">`,
      ).join('')
    : ''
  const quadro = info ? `<picture>${fontes}${img}</picture>` : img
  const classe = /\.svg$/i.test(src) ? 'artigo-foto artigo-foto--info' : 'artigo-foto'
  return `<figure class="${classe}">${quadro}${legenda ? `<figcaption>${md.utils.escapeHtml(legenda)}</figcaption>` : ''}</figure>\n`
}

// Imagem sozinha na linha não leva <p> em volta (figure dentro de p é HTML inválido).
md.core.ruler.push('imagem_sem_p', (state) => {
  const tk = state.tokens
  for (let i = 1; i < tk.length - 1; i++) {
    const f = tk[i].children
    if (tk[i].type === 'inline' && tk[i - 1].type === 'paragraph_open' && f?.length === 1 && f[0].type === 'image')
      tk[i - 1].hidden = tk[i + 1].hidden = true
  }
})

// Link interno (/blog/outro-artigo) ganha a base do site (GitHub Pages) e a barra final.
md.core.ruler.push('links_internos', (state) => {
  const marcar = (tokens) =>
    tokens.forEach((t) => {
      if (t.type === 'link_open') {
        const href = t.attrGet('href') || ''
        if (/^\/(?!\/)/.test(href)) t.attrSet('href', comBase(href.replace(/\/?$/, '/')))
      }
      if (t.children) marcar(t.children)
    })
  marcar(state.tokens)
})

// Vídeo do YouTube em linha própria: ::youtube[ID] legenda
// Embeda por youtube-nocookie (sem cookie de rastreio antes do play), carrega só ao entrar na tela.
const ID_YOUTUBE = /^[\w-]{11}$/
md.block.ruler.before('paragraph', 'youtube', (state, linha, fim, silencioso) => {
  const ini = state.bMarks[linha] + state.tShift[linha]
  const texto = state.src.slice(ini, state.eMarks[linha])
  const m = texto.match(/^::youtube\[([^\]]*)\]\s*(.*)$/)
  if (!m) return false
  if (!ID_YOUTUBE.test(m[1])) throw new Error(`::youtube[${m[1]}]: ID inválido (11 caracteres)`)
  if (silencioso) return true
  const t = state.push('youtube', '', 0)
  t.meta = { id: m[1], legenda: m[2].trim() }
  t.map = [linha, linha + 1]
  state.line = linha + 1
  return true
})
md.renderer.rules.youtube = (tokens, i) => {
  const { id, legenda } = tokens[i].meta
  const titulo = md.utils.escapeHtml(legenda || 'Vídeo do YouTube')
  return (
    `<figure class="artigo-video"><div class="artigo-video__quadro">` +
    `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${titulo}" loading="lazy" allowfullscreen ` +
    `referrerpolicy="strict-origin-when-cross-origin"></iframe></div>` +
    `${legenda ? `<figcaption>${titulo}</figcaption>` : ''}</figure>\n`
  )
}

function separar(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) throw new Error('Artigo sem frontmatter (--- ... ---)')
  const meta = {}
  for (const linha of m[1].split(/\r?\n/)) {
    const i = linha.indexOf(':')
    if (i < 0) continue
    meta[linha.slice(0, i).trim()] = linha
      .slice(i + 1)
      .trim()
      .replace(/^"(.*)"$/, '$1')
  }
  if (meta.emTrintaSegundos)
    meta.emTrintaSegundos = meta.emTrintaSegundos
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean)
  return { meta, corpo: m[2] }
}

// No FAQ, cada h3 + parágrafos vira um <details> (resposta recolhível, legível sem JS).
function faqComoDetails(html) {
  const ini = html.search(/<h2[^>]*>[^<]*perguntas frequentes/i)
  if (ini < 0) return html
  const resto = html.slice(ini)
  const fim = resto.slice(5).search(/<h2[ >]/)
  const bloco = fim < 0 ? resto : resto.slice(0, fim + 5)
  const novo = bloco.replace(
    /<h3[^>]*>(.*?)<\/h3>\s*((?:<p>[\s\S]*?<\/p>\s*)+)/g,
    '<details class="faq"><summary>$1</summary><div class="faq__corpo">$2</div></details>\n',
  )
  return html.slice(0, ini) + novo + resto.slice(bloco.length)
}

export function lerArtigo(raw) {
  const { meta, corpo } = separar(raw)
  const tokens = md.parse(corpo, {})
  const toc = []
  const faq = []
  let emFaq = false
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i]
    if (t.type !== 'heading_open') {
      if (emFaq && t.type === 'inline' && tokens[i - 1]?.type === 'paragraph_open' && faq.length) {
        const f = faq[faq.length - 1]
        f.resposta = f.resposta ? `${f.resposta} ${t.content}` : t.content
      }
      continue
    }
    const texto = tokens[i + 1].content
    if (t.tag === 'h2') {
      toc.push({ id: slugify(texto), texto })
      emFaq = /perguntas frequentes/i.test(texto)
    } else if (t.tag === 'h3' && emFaq) {
      faq.push({ pergunta: texto, resposta: '' })
    }
  }
  const palavras = corpo
    .replace(/[#|>*`_-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length
  return { meta, html: faqComoDetails(md.render(corpo)), toc, faq, minutos: Math.max(1, Math.ceil(palavras / 200)) }
}
