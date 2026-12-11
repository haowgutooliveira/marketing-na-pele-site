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
