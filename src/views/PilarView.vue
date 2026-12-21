<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ArticleCard from '../components/base/ArticleCard.vue'
import BannerCta from '../components/base/BannerCta.vue'
import NotFoundView from './NotFoundView.vue'
import { artigos } from '../content/index.js'
import { PILARES, artigosDoPilar, pilaresComArtigos } from '../data/pilares.js'
import { FOTO_FUNDO } from '../data/fotos.js'
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'

const route = useRoute()
const pilar = computed(() => PILARES.find((p) => p.slug === route.params.pilar))
const lista = computed(() => (pilar.value ? artigosDoPilar(artigos, pilar.value.slug) : []))
const existe = computed(() => !!pilar.value && lista.value.length > 0)
const todos = pilaresComArtigos(artigos)

if (existe.value) {
  useSeo({
    titulo: `${pilar.value.nome} | Blog Marketing na Pele`,
    descricao: pilar.value.descricao,
    caminho: `/blog/pilar/${pilar.value.slug}`,
  })
}
</script>

<template>
  <NotFoundView v-if="!existe" />
  <section v-else class="pagina container">
    <div class="blog-topo">
      <h1 style="font-size: clamp(3rem, 8vw, 6.5rem)">{{ pilar.nome }}</h1>
      <p class="lead">{{ pilar.descricao }}</p>
    </div>
    <nav class="chips" aria-label="Filtrar por tema">
      <RouterLink to="/blog">Todos</RouterLink>
      <RouterLink v-for="p in todos" :key="p.slug" :to="`/blog/pilar/${p.slug}`">{{ p.nome }}</RouterLink>
    </nav>
    <!-- o banner entra depois da 1ª fileira (3 cards); com 3 ou menos, depois da lista -->
    <div class="grid-cards"><ArticleCard v-for="a in lista.slice(0, 3)" :key="a.slug" :artigo="a" :nivel="2" /></div>
    <BannerCta
      data-teste="cta-lista"
      titulo="Lendo sobre agenda, preço e posicionamento? Veja como isso aparece no seu perfil."
      :foto="FOTO_FUNDO.blog"
      :nota="`Gratuito. Análise individual. Resposta em até ${negocio.prazoRaioX}.`"
      posicao="blog-lista"
    />
    <div v-if="lista.length > 3" class="grid-cards"
      ><ArticleCard v-for="a in lista.slice(3)" :key="a.slug" :artigo="a" :nivel="2"
    /></div>
  </section>
</template>
