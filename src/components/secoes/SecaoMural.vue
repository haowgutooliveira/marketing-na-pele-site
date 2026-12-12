<script setup>
// "Você já pensou isso?": título com destaque em azul, lead e o mural de frases (módulo de seção de src/lib/paginas.js).
import MuralDores from '../base/MuralDores.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  titulo: { type: String, required: true },
  destaque: { type: String, required: true }, // fim do H2, em azul
  lead: { type: String, required: true },
  frases: { type: Array, required: true }, // [{ frase, src, pos }] (fotos decorativas)
})
</script>

<template>
  <section class="secao secao-mural">
    <div class="container">
      <h2 v-reveal
        >{{ titulo }} <span style="color: var(--azul)">{{ destaque }}</span></h2
      >
      <p v-reveal class="lead">{{ lead }}</p>
      <MuralDores :frases="frases" />
    </div>
  </section>
</template>
