<script setup>
// Perguntas frequentes recolhíveis (módulo de seção de src/lib/paginas.js). HTML idêntico ao das views escritas à mão.
import BaseDetails from '../base/BaseDetails.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  titulo: { type: String, required: true },
  perguntas: { type: Array, required: true }, // [{ pergunta, resposta }]
})
</script>

<template>
  <section class="secao">
    <div class="container faq-grid">
      <h2 v-reveal>{{ titulo }}</h2>
      <div v-reveal>
        <BaseDetails v-for="p in perguntas" :key="p.pergunta" :titulo="p.pergunta"
          ><p>{{ p.resposta }}</p></BaseDetails
        >
      </div>
    </div>
  </section>
</template>
