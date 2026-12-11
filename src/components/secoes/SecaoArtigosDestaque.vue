<script setup>
// Artigos mais recentes do blog em cards (módulo de seção de src/lib/paginas.js). Os artigos vêm de content/index.js,
// não do JSON: o JSON só diz o título, o link e quantos mostrar.
import { computed } from 'vue'
import ArticleCard from '../base/ArticleCard.vue'
import { artigos } from '../../content/index.js'
import { vReveal } from '../../lib/reveal.js'

const props = defineProps({
  titulo: { type: String, required: true },
  link: { type: Object, required: true }, // { texto, para }
  quantidade: { type: Number, required: true },
})
const destaques = computed(() => artigos.slice(0, props.quantidade))
</script>

<template>
  <section class="secao">
    <div class="container">
      <div v-reveal class="cab-secao">
        <h2 style="margin: 0">{{ titulo }}</h2>
        <RouterLink :to="link.para">{{ link.texto }}</RouterLink>
      </div>
      <div class="grid-cards"><ArticleCard v-for="a in destaques" :key="a.slug" v-reveal :artigo="a" /></div>
    </div>
  </section>
</template>
