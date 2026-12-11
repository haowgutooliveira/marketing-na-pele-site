<script setup>
// Seção clara com título, lead e lista simples (módulo de seção de src/lib/paginas.js). HTML idêntico ao da antiga DiagnosticoView.
import { vReveal } from '../../lib/reveal.js'

defineProps({
  titulo: { type: String, required: true },
  lead: { type: String, required: true },
  itens: { type: Array, required: true }, // [texto]
})
</script>

<template>
  <section class="secao secao--claro">
    <div class="container">
      <div v-reveal class="blog-topo">
        <h2 style="margin: 0">{{ titulo }}</h2>
        <p class="lead" style="margin: 0">{{ lead }}</p>
      </div>
      <ul class="lista-simples" style="margin-top: 32px; font-size: 1.15rem">
        <li v-for="item in itens" :key="item">{{ item }}</li>
      </ul>
    </div>
  </section>
</template>
