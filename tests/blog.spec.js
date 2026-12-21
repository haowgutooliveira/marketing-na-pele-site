import { describe, it, expect } from 'vitest'
import { lerArtigo } from '../src/lib/blog.js'

const raw = `---
titulo: "Agenda cheia: indicação e sistema"
resumo: Resumo curto
emTrintaSegundos: "Linha 1|Linha 2|Linha 3"
pilar: agenda
data: 2026-12-08
slug: agenda-cheia-tatuador
---
Introdução do artigo com palavras suficientes para contar.

## Primeira seção

Texto da seção.

| Coluna A | Coluna B |
|---|---|
| 1 | 2 |

## Perguntas Frequentes

### O que é agenda por sistema?

É um processo que você controla.

### Quanto tempo leva?

Depende do ponto de partida.
`

describe('lerArtigo (CF-05)', () => {
  const a = lerArtigo(raw)
  it('lê os metadados do frontmatter', () => {
    expect(a.meta.titulo).toBe('Agenda cheia: indicação e sistema')
    expect(a.meta.pilar).toBe('agenda')
    expect(a.meta.slug).toBe('agenda-cheia-tatuador')
    expect(a.meta.emTrintaSegundos).toEqual(['Linha 1', 'Linha 2', 'Linha 3'])
  })
  it('converte markdown, incluindo tabela', () => {
    expect(a.html).toContain('<table>')
    expect(a.html).toContain('<h2 id="primeira-secao">')
  })
  it('gera o índice só com os h2, com id e texto', () => {
    expect(a.toc).toEqual([
      { id: 'primeira-secao', texto: 'Primeira seção' },
      { id: 'perguntas-frequentes', texto: 'Perguntas Frequentes' },
    ])
  })
  it('extrai o FAQ para o JSON-LD', () => {
    expect(a.faq).toEqual([
      { pergunta: 'O que é agenda por sistema?', resposta: 'É um processo que você controla.' },
      { pergunta: 'Quanto tempo leva?', resposta: 'Depende do ponto de partida.' },
    ])
  })
  it('o FAQ vira <details> com a pergunta no <summary>', () => {
    expect(a.html).toContain('<details class="faq"><summary>O que é agenda por sistema?</summary>')
    expect(a.html.match(/<details class="faq">/g)).toHaveLength(2)
    expect(a.html).not.toContain('<h3 id="o-que-e-agenda-por-sistema">')
  })
  it('calcula o tempo de leitura em minutos (mínimo 1)', () => {
    expect(a.minutos).toBeGreaterThanOrEqual(1)
  })
  it('artigo sem frontmatter gera erro claro', () => {
    expect(() => lerArtigo('# só texto')).toThrow(/frontmatter/i)
  })
})

describe('mídia no artigo: imagem, vídeo e link interno', () => {
  const base = `---
titulo: T
slug: t
---
Texto.

![Mãos tatuadas em fundo escuro](/fotos/17.jpg "Legenda da foto")

::youtube[eYZrkWYhWVQ] Vídeo sobre o mercado de tatuagem

Veja [outro artigo](/blog/tatuador-nichado) e [um site](https://exemplo.com).
`
  const { html } = lerArtigo(base)
  it('imagem vira figure com picture AVIF/WebP, alt e legenda, sem <p> em volta', () => {
    expect(html).toContain('<figure class="artigo-foto"><picture>')
    expect(html).toContain('type="image/avif"')
    expect(html).toContain('alt="Mãos tatuadas em fundo escuro"')
    expect(html).toContain('<figcaption>Legenda da foto</figcaption>')
    expect(html).not.toMatch(/<p>\s*<figure/)
  })
  it('SVG (infográfico) recebe a classe própria, sem recorte', () => {
    const { html: h } = lerArtigo('---\nslug: x\n---\n![Infográfico](/infograficos/a.svg "Legenda")\n')
    expect(h).toContain('class="artigo-foto artigo-foto--info"')
  })
  it('recusa imagem sem texto alternativo', () => {
    expect(() => lerArtigo('---\nslug: x\n---\n![](/fotos/17.jpg)\n')).toThrow(/alternativo/)
  })
  it('vídeo vira iframe youtube-nocookie lazy, com título e legenda', () => {
    expect(html).toContain('src="https://www.youtube-nocookie.com/embed/eYZrkWYhWVQ"')
    expect(html).toContain('loading="lazy"')
    expect(html).toContain('<figcaption>Vídeo sobre o mercado de tatuagem</figcaption>')
  })
  it('recusa ID de vídeo inválido (evita injeção)', () => {
    expect(() => lerArtigo('---\nslug: x\n---\n::youtube[a"><script>] x\n')).toThrow(/inválido/)
  })
  it('link interno ganha base e barra final; externo fica como está', () => {
    expect(html).toContain('href="/blog/tatuador-nichado/"')
    expect(html).toContain('href="https://exemplo.com"')
  })
})
