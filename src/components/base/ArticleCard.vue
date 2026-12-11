<script setup>
import { computed } from 'vue'
import { PILARES } from '../../data/pilares.js'
const props = defineProps({ artigo: { type: Object, required: true } })
const pilar = computed(() => PILARES.find((p) => p.slug === props.artigo.pilar)?.nome || '')
</script>

<template>
  <article class="card-artigo">
    <p class="card-artigo__pilar">{{ pilar }}</p>
    <h3><RouterLink :to="`/blog/${artigo.slug}`">{{ artigo.titulo }}</RouterLink></h3>
    <p>{{ artigo.resumo }}</p>
    <p class="meta">{{ artigo.minutos }} min de leitura</p>
  </article>
</template>
