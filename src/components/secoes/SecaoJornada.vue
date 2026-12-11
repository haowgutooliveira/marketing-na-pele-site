<script setup>
// Jornada do cliente em seção escura (módulo de seção de src/lib/paginas.js). HTML idêntico ao da antiga MetodoView.
import CtaButton from '../base/CtaButton.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  titulo: { type: String, required: true },
  etapas: { type: Array, required: true }, // [{ nome, texto }]
  cta: { type: Object, required: true }, // { texto, posicao }
})
</script>

<template>
  <section class="secao secao--escura">
    <div class="container">
      <h2 v-reveal>{{ titulo }}</h2>
      <ol class="jornada">
        <li v-for="(e, i) in etapas" :key="e.nome" v-reveal>
          <span class="jornada__n">{{ String(i + 1).padStart(2, '0') }} →</span><strong>{{ e.nome }}</strong
          ><span>{{ e.texto }}</span>
        </li>
      </ol>
      <p style="margin-top: 40px"><CtaButton :texto="cta.texto" :posicao="cta.posicao" /></p>
    </div>
  </section>
</template>
