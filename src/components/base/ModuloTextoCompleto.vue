<script setup>
// Módulo de texto corrido: título + markdown (sem HTML cru; ver lib/markdown.js).
// Estrutura adaptada do FullText do gp-vue-boilerplate (Grabarz & Partner, MIT). Ver THIRD_PARTY_NOTICES.md.
import { computed, useId } from 'vue'
import { markdownSeguro } from '../../lib/markdown.js'
import { vReveal } from '../../lib/reveal.js'
import { textoPreenchido } from '../../lib/modulos.js'

const props = defineProps({
  titulo: { type: String, required: true, validator: textoPreenchido },
  texto: { type: String, required: true },
  fundo: { type: String, default: 'papel', validator: (v) => ['papel', 'claro'].includes(v) },
})
const idTitulo = useId()
const temTitulo = computed(() => textoPreenchido(props.titulo))
const html = computed(() => markdownSeguro(props.texto))
</script>

<template>
  <section
    class="secao modulo-texto"
    :class="{ 'secao--claro': fundo === 'claro' }"
    :aria-labelledby="temTitulo ? idTitulo : undefined"
  >
    <div class="container">
      <h2 v-if="temTitulo" :id="idTitulo" v-reveal>{{ titulo }}</h2>
      <!-- eslint-disable-next-line vue/no-v-html -- markdownSeguro: html:false, sem HTML cru do conteúdo -->
      <div v-reveal class="corpo" v-html="html" />
    </div>
  </section>
</template>
