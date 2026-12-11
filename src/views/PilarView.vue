<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ArticleCard from '../components/base/ArticleCard.vue'
import CtaButton from '../components/base/CtaButton.vue'
import NotFoundView from './NotFoundView.vue'
import { artigos } from '../content/index.js'
import { PILARES, artigosDoPilar, pilaresComArtigos } from '../data/pilares.js'
import { useSeo } from '../composables/useSeo.js'

const route = useRoute()
const pilar = computed(() => PILARES.find((p) => p.slug === route.params.pilar))
const lista = computed(() => (pilar.value ? artigosDoPilar(artigos, pilar.value.slug) : []))
const existe = computed(() => !!pilar.value && lista.value.length > 0)
const todos = pilaresComArtigos(artigos)

if (existe.value) {
  useSeo({ titulo: `${pilar.value.nome} | Blog Marketing na Pele`, descricao: pilar.value.descricao, caminho: `/blog/pilar/${pilar.value.slug}` })
}
</script>

<template>
  <NotFoundView v-if="!existe" />
  <section v-else class="pagina container">
    <h1>{{ pilar.nome }}</h1>
    <p class="lead">{{ pilar.descricao }}</p>
    <nav class="chips" aria-label="Filtrar por tema">
      <RouterLink to="/blog">Todos</RouterLink>
      <RouterLink v-for="p in todos" :key="p.slug" :to="`/blog/pilar/${p.slug}`">{{ p.nome }}</RouterLink>
    </nav>
    <div class="grid-cards"><ArticleCard v-for="a in lista" :key="a.slug" :artigo="a" :nivel="2" /></div>
    <div class="faixa-cta"><p>Quer ver isso aplicado ao seu perfil?</p><CtaButton posicao="fim" /></div>
  </section>
</template>
