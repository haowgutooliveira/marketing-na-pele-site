<script setup>
// Seção escura com título e um parágrafo (módulo de seção de src/lib/paginas.js). HTML idêntico ao da antiga DiagnosticoView.
import { vReveal } from '../../lib/reveal.js'

defineProps({
  titulo: { type: String, required: true },
  texto: { type: String, required: true },
})
</script>

<template>
  <section class="secao secao--escura">
    <div class="container">
      <h2 v-reveal>{{ titulo }}</h2>
      <p class="lead" style="max-width: 58ch">{{ texto }}</p>
    </div>
  </section>
</template>
