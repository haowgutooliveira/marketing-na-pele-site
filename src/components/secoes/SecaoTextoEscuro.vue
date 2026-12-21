<script setup>
// Seção escura com título e um parágrafo (módulo de seção de src/lib/paginas.js). HTML idêntico ao da antiga DiagnosticoView.
import { vReveal } from '../../lib/reveal.js'
import CtaButton from '../base/CtaButton.vue'

defineProps({
  titulo: { type: String, required: true },
  texto: { type: String, required: true },
  // { texto?, posicao? }: botão opcional ao Raio-X (CtaButton). Sem cta, o HTML é o mesmo de antes.
  cta: { type: Object, default: null },
})
</script>

<template>
  <section class="secao secao--escura">
    <div class="container">
      <h2 v-reveal>{{ titulo }}</h2>
      <p class="lead" style="max-width: 58ch">{{ texto }}</p>
      <div v-if="cta" class="acoes"
        ><CtaButton v-bind="cta.texto ? { texto: cta.texto } : {}" :posicao="cta.posicao || 'texto-escuro'"
      /></div>
    </div>
  </section>
</template>
