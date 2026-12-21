<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BlogIndice from '../components/BlogIndice.vue'
import NotFoundView from './NotFoundView.vue'
import { artigos } from '../content/index.js'
import { PILARES, artigosDoPilar } from '../data/pilares.js'
import { useSeo } from '../composables/useSeo.js'

const route = useRoute()
const pilar = computed(() => PILARES.find((p) => p.slug === route.params.pilar))
const lista = computed(() => (pilar.value ? artigosDoPilar(artigos, pilar.value.slug) : []))
const existe = computed(() => !!pilar.value && lista.value.length > 0)
const hero = computed(() => ({ rotulo: 'Blog · tema', titulo: pilar.value?.nome, apoio: pilar.value?.descricao }))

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
  <BlogIndice v-else :hero="hero" :lista="lista" :atual="pilar.slug" />
</template>
