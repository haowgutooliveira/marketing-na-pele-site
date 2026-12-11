// Markdown dos módulos genéricos (páginas por JSON): sem HTML cru e com links externos protegidos.
import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({ html: false, linkify: true })
const externo = (href) => /^https?:\/\//i.test(href)

md.core.ruler.push('rel_externo', (state) => {
  const marcar = (tokens) =>
    tokens.forEach((t) => {
      if (t.type === 'link_open' && externo(t.attrGet('href') || '')) t.attrSet('rel', 'noopener noreferrer')
      if (t.children) marcar(t.children)
    })
  marcar(state.tokens)
})

export const markdownSeguro = (texto) => (texto ? md.render(texto) : '')
