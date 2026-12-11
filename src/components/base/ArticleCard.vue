<script setup>
import { computed } from 'vue'
import { PILARES } from '../../data/pilares.js'
const props = defineProps({ artigo: { type: Object, required: true }, nivel: { type: Number, default: 3 } })
const pilar = computed(() => PILARES.find((p) => p.slug === props.artigo.pilar)?.nome || '')
</script>

<template>
  <article class="card-artigo">
    <p class="card-artigo__pilar">{{ pilar }}</p>
    <component :is="`h${nivel}`"><RouterLink :to="`/blog/${artigo.slug}`">{{ artigo.titulo }}</RouterLink></component>
    <p>{{ artigo.resumo }}</p>
    <p class="meta">{{ artigo.minutos }} min de leitura</p>
  </article>
</template>
