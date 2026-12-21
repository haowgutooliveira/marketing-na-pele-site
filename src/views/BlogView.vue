<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BlogIndice from '../components/BlogIndice.vue'
import NotFoundView from './NotFoundView.vue'
import { artigos } from '../content/index.js'
import { PILARES, artigosDoPilar } from '../data/pilares.js'
import { useSeo } from '../composables/useSeo.js'

// /blog e /blog/pilar/:pilar são a mesma página: a hero é sempre a padrão; o tema só filtra a lista abaixo dos cartões
const route = useRoute()
const pilar = computed(() => PILARES.find((p) => p.slug === route.params.pilar))
const existe = computed(
  () => !route.params.pilar || (!!pilar.value && artigosDoPilar(artigos, pilar.value.slug).length > 0),
)
useSeo(() =>
  pilar.value && existe.value
    ? {
        titulo: `${pilar.value.nome} | Blog Marketing na Pele`,
        descricao: pilar.value.descricao,
        caminho: `/blog/pilar/${pilar.value.slug}`,
      }
    : {
        titulo: 'Blog | Marketing na Pele',
        descricao:
          'Artigos Para tatuadores, body piercers e estúdios de tatuagem sobre agenda, cliente certo, preço, Instagram e posicionamento.',
        caminho: '/blog',
      },
)
const HERO = {
  rotulo: 'Blog da Marketing na Pele',
  titulo: 'Leitura para quem quer a agenda cheia e previsível, com o',
  destaque: 'cliente certo.',
  apoio:
    'Artigos sobre agenda, preço e posicionamento, escritos para tatuadores, body piercers e estúdios. Comece pela dor que mais pesa hoje.',
}
</script>

<template>
  <NotFoundView v-if="!existe" />
  <BlogIndice v-else :hero="HERO" :atual="pilar?.slug || ''" />
</template>
