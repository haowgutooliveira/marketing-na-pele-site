# Spec: blog-capas-og-e-hero (feat, retroativa)

Data: 2026-12-21

## Contexto

A branch reúne duas entregas feitas em sequência e mergeadas juntas por decisão do founder:

1. **Hero da Home sem calendário**: ver `docs/specs/hero-home-sem-calendario.md` (3 commits já na branch).
2. **Blog com imagens, vídeo, compartilhamento (OG) e novas capas**: os artigos precisam de foto de destaque, imagens e infográficos no texto, vídeo de apoio, links internos que funcionem no GitHub Pages e uma prévia correta quando o link é compartilhado (WhatsApp, LinkedIn, X).

## O que mudou (blog)

- `src/lib/blog.js`: o markdown dos artigos passa a aceitar
  - `![alt](/fotos/x.jpg "legenda")` renderizado como `<figure><picture>` com AVIF/WebP do manifesto, legenda e sem `<p>` em volta; sem texto alternativo a imagem é recusada; SVG ganha a classe `artigo-foto--info`;
  - `::youtube[ID] legenda` renderizado como iframe `youtube-nocookie`, `loading="lazy"`; ID fora do padrão de 11 caracteres lança erro;
  - links internos (`/blog/...`) ganham a base do site e a barra final.
- `src/lib/seo.js` e `src/composables/useSeo.js`: `og:image` absoluta (1200x630), `twitter:card` grande, `og:site_name`, `article:published_time`; `schemaArtigo` aceita `image`.
- `scripts/og.js` (novo): gera `public/og/<slug>.jpg` a partir da capa de cada artigo, mais `padrao.jpg`; roda no `buildStart` (`vite.config.js`); `public/og` está no `.gitignore`.
- `src/views/ArtigoView.vue`: passa imagem própria, alt da capa e data ao SEO; rótulo "Resumo em 30 segundos".
- `src/data/fotos.js` e `imagens.json`: capas de `faturamento-tatuador` e `bio-instagram-tatuador`.
- Capa da bio trocada para `pexels-airamdphoto-15189496` (mãos com celular, 1066x1600); a foto anterior foi removida do projeto, inclusive das variantes AVIF/WebP e da pasta de imagens-fonte.
- Artigos novos no site: `bio-instagram-tatuador.md` e `faturamento-tatuador.md`.
- `public/infograficos/` e `public/fotos/artigo/`: infográficos do faturamento e SVGs do artigo `marketing-para-tatuador` (o artigo em si ainda não está no site).
- Specs e UX: `docs/specs/*` e `docs/ux/*` atualizados com as decisões da nova UI.

## Decisões

- Tipo `feat`: muda o que o visitante vê e o que as redes mostram.
- Um único commit para tudo, a pedido do founder (Hero + blog), em vez de um commit por fatia.
- O artigo `marketing-para-tatuador` fica **fora** deste PR; só os 3 SVGs dele seguem junto (sem uso por enquanto).
- Imagem de compartilhamento é gerada no build, não versionada.

## Verificação

- [x] [CF-01] Imagem vira `figure` com `picture` AVIF/WebP, alt e legenda, sem `<p>` (`tests/blog.spec.js`)
- [x] [CF-02] SVG recebe classe própria, sem recorte (`tests/blog.spec.js`)
- [x] [CF-03] Vídeo vira iframe `youtube-nocookie` lazy com título e legenda (`tests/blog.spec.js`)
- [x] [CF-04] Link interno ganha base e barra final; externo não muda (`tests/blog.spec.js`)
- [x] [CF-05] Toda página tem `og:image` absoluta 1200x630 e `twitter:card` grande (`tests/seo.spec.js`)
- [x] [CF-06] Artigo usa imagem própria, alt da capa e data de publicação (`tests/seo.spec.js`)
- [x] [CF-07] Todo artigo com foto tem imagem OG na lista do gerador (`tests/seo.spec.js`)
- [x] [CF-08] Carrega os 9 artigos publicados (`tests/content.spec.js`)
- [x] [CF-09] Toda imagem usada no texto dos artigos existe em `public/` (`tests/content.spec.js`, validado removendo a capa)
- [x] [CI-01] Imagem sem texto alternativo é recusada (`tests/blog.spec.js`)
- [x] [CI-02] ID de vídeo inválido é recusado, evitando injeção (`tests/blog.spec.js`)
- [x] Snapshot golden atualizado
