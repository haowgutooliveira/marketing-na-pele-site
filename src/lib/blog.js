import MarkdownIt from 'markdown-it'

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
