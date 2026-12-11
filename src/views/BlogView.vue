<script setup>
import ArticleCard from '../components/base/ArticleCard.vue'
import CtaButton from '../components/base/CtaButton.vue'
import { artigos } from '../content/index.js'
import { pilaresComArtigos } from '../data/pilares.js'
import { useSeo } from '../composables/useSeo.js'
useSeo({ titulo: 'Blog | Marketing na Pele', descricao: 'Artigos para tatuadores, body piercers e estúdios sobre agenda, cliente certo, preço, Instagram e posicionamento.', caminho: '/blog' })
const pilares = pilaresComArtigos(artigos)
</script>

<template>
  <section class="pagina container">
    <h1>Blog</h1>
    <p class="lead">Artigos para quem quer uma agenda previsível com o cliente certo.</p>
    <nav data-teste="pilares" class="chips" aria-label="Filtrar por tema">
      <RouterLink v-for="p in pilares" :key="p.slug" :to="`/blog/pilar/${p.slug}`">{{ p.nome }}</RouterLink>
    </nav>
    <div class="grid-cards"><ArticleCard v-for="a in artigos" :key="a.slug" :artigo="a" :nivel="2" /></div>
    <div class="faixa-cta"><p>Quer ver isso aplicado ao seu perfil?</p><CtaButton posicao="fim" /></div>
  </section>
</template>
