<script setup>
// "Você já pensou isso?" em cards com foto e frase de dor (módulo de seção de src/lib/paginas.js).
import CardsDor from '../base/CardsDor.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  titulo: { type: String, required: true },
  destaque: { type: String, required: true }, // fim do H2, em azul
  lead: { type: String, required: true },
  frases: { type: Array, required: true }, // [{ frase, src, pos }] (fotos decorativas)
})
</script>

<template>
  <section class="secao secao-dores">
    <div class="container">
      <div class="cab-home">
        <h2 v-reveal
          >{{ titulo }} <span class="cab-home__destaque">{{ destaque }}</span></h2
        >
        <p v-reveal class="lead">{{ lead }}</p>
      </div>
      <CardsDor v-reveal :frases="frases" />
    </div>
  </section>
</template>
