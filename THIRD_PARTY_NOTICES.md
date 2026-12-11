# Avisos de terceiros

## gp-vue-boilerplate (Grabarz & Partner)

Origem: https://github.com/GrabarzUndPartner/gp-vue-boilerplate

Adaptamos deste projeto a estrutura e o comportamento dos módulos de página e o formato das páginas montadas por JSON
(`content/pages`). O código foi reescrito para Vue 3 + Vite + vite-ssg e para a identidade da Marketing na Pele.
Arquivos com código adaptado (cada um traz um comentário no topo):

- `src/components/base/ModuloStage.vue` (Stage)
- `src/components/base/ModuloTextoImagem.vue` (TextImage)
- `src/components/base/ModuloTextoCompleto.vue` (FullText)
- `src/components/base/ModuloImagem.vue` (SinglePicture)
- `src/components/base/BaseImagem.vue` (imagem responsiva, no espírito do nuxt-booster)
- `src/lib/paginas.js` (formato `{ components: [{ component, data }] }`)

Licença original:

```
MIT License

Copyright (c) 2018 Grabarz & Partner Werbeagentur GmbH

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
