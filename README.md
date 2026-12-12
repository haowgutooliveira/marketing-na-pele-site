# Marketing na Pele: site, blog e landing do Raio-X

Site da agência Marketing na Pele (marketing de performance Para tatuadores, body piercers e estúdios de tatuagem).
Vue 3 + Vite + vite-ssg, publicado no GitHub Pages.

- Plano de UX/UI: [`docs/ux/plano-ux-ui-marketing-na-pele.md`](docs/ux/plano-ux-ui-marketing-na-pele.md)
- Specs de implementação: [`docs/specs/`](docs/specs/)
- Avisos de terceiros: [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)

## Comandos

| Comando                   | O que faz                                                        |
| ------------------------- | ---------------------------------------------------------------- |
| `npm run dev`             | Site local (valida as páginas JSON ao subir e a cada salvamento) |
| `npm run test:unit`       | Testes (Vitest)                                                  |
| `npm run lint`            | ESLint, Stylelint e Prettier                                     |
| `npm run build`           | Gera o site estático em `dist/`, com sitemap e robots            |
| `npm run storybook`       | Kit de componentes no Storybook                                  |

O guia do kit também fica no site, em `/guia-de-componentes` (fora do sitemap).

## Como criar ou editar uma página por JSON

Home, Método, Diagnóstico, Privacidade, Obrigado e 404 são montadas a partir de `src/content/paginas/<pagina>.json`.
Blog, artigos, pilares e Raio-X continuam escritos em Vue.

```json
{
  "seo": { "titulo": "Título | Marketing na Pele", "descricao": "Resumo para o Google.", "caminho": "/exemplo" },
  "components": [
    {
      "component": "ModuloStage",
      "data": {
        "titulo": "Título da página",
        "nivel": 1,
        "apoio": "Linha de apoio.",
        "imagem": { "src": "/fotos/06.jpg", "alt": "Descrição da foto" },
        "cta": { "posicao": "topo" }
      }
    },
    { "component": "ModuloTextoCompleto", "data": { "titulo": "Seção", "texto": "Texto em **markdown**." } }
  ]
}
```

1. Crie o JSON em `src/content/paginas/`. A lista de módulos e dos campos de cada um fica em `MODULOS`, em `src/lib/paginas.js`.
2. Crie a view com `<PaginaModular :pagina="pagina('exemplo')" />` e a rota em `src/router`.
3. Rode `npm run dev`. Se o JSON estiver errado, o erro diz o arquivo, o módulo e o campo, por exemplo
   `exemplo.json › components[1] › titulo ausente`. Foto citada que não existe em `public/` também é acusada.

Regras do conteúdo:

- **Um H1 por página:** só o primeiro `ModuloStage`, com `"nivel": 1`.
- **Fotos:** `{ "src", "alt" }`, ou `{ "src", "decorativa": true }` quando a foto for só enfeite.
- **Markdown** (`markdown-it`, sem HTML cru) nos campos `texto` dos módulos genéricos.
- **Dados do negócio** por marcador: `{{negocio.prazoRaioX}}`, `{{negocio.prazoDiagnostico}}`, `{{negocio.nome}}` e
  `{{negocio.instagramHandle}}`. Marcador fora dessa lista quebra a validação.
- **JSON-LD** por nome em `seo.jsonld` (hoje só `"organizacao"`); `"noindex": true` tira a página do Google.

## Google Tag Manager

Defina `VITE_GTM_ID` (ver `.env.example`; em produção, em `vars` do GitHub Actions). O GTM só carrega após o aceite no banner de cookies; GA4, Pixel e demais tags são configurados dentro do contêiner.
