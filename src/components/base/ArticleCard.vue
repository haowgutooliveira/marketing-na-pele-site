<script setup>
import { computed } from 'vue'
import FotoArtigo from './FotoArtigo.vue'
import { PILARES } from '../../data/pilares.js'
import { FOTO_ARTIGO } from '../../data/fotos.js'
const props = defineProps({ artigo: { type: Object, required: true }, nivel: { type: Number, default: 3 } })
const pilar = computed(() => PILARES.find((p) => p.slug === props.artigo.pilar)?.nome || '')
const foto = computed(() => FOTO_ARTIGO[props.artigo.slug])
</script>

<template>
  <article class="card-artigo">
    <FotoArtigo v-if="foto" :src="foto.src" alt="" proporcao="4/3" />
    <p class="card-artigo__pilar">{{ pilar }}</p>
    <component :is="`h${nivel}`"
      ><RouterLink :to="`/blog/${artigo.slug}`">{{ artigo.titulo }}</RouterLink></component
    >
    <p>{{ artigo.resumo }}</p>
    <p class="meta">{{ artigo.minutos }} min de leitura</p>
  </article>
</template>
