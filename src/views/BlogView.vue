<script setup>
import BlogIndice from '../components/BlogIndice.vue'
import { artigos } from '../content/index.js'
import { useSeo } from '../composables/useSeo.js'
useSeo({
  titulo: 'Blog | Marketing na Pele',
  descricao:
    'Artigos Para tatuadores, body piercers e estúdios de tatuagem sobre agenda, cliente certo, preço, Instagram e posicionamento.',
  caminho: '/blog',
})
const HERO = {
  rotulo: 'Blog da Marketing na Pele',
  titulo: 'Leitura para quem quer a agenda cheia e previsível, com o',
  destaque: 'cliente certo.',
  apoio:
    'Artigos sobre agenda, preço e posicionamento, escritos para tatuadores, body piercers e estúdios. Comece pela dor que mais pesa hoje.',
}
</script>

<template>
  <BlogIndice :hero="HERO" :lista="artigos" />
</template>
