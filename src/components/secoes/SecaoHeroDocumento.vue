<script setup>
// Abertura da /diagnostico: o ModuloStage (foto de fundo, título, apoio, CTA, link e selos) com o DocumentoPlano na
// coluna lateral (módulo de seção de src/lib/paginas.js).
import { computed } from 'vue'
import ModuloStage from '../base/ModuloStage.vue'
import DocumentoPlano from '../base/DocumentoPlano.vue'

const props = defineProps({
  titulo: { type: String, required: true },
  nivel: { type: Number, default: 1 },
  rotulo: { type: String, default: '' },
  destaque: { type: String, default: '' },
  apoio: { type: String, default: '' },
  imagem: { type: Object, required: true },
  cta: { type: Object, default: null },
  link: { type: Object, default: null },
  selos: { type: Array, default: () => [] },
  documento: { type: Object, required: true }, // { selo, para, titulo, itens: [{ numero, texto }] }
})
const stage = computed(() => {
  const { documento, ...resto } = props // eslint-disable-line no-unused-vars
  return resto
})
</script>

<template>
  <ModuloStage v-bind="stage"><DocumentoPlano v-bind="documento" /></ModuloStage>
</template>
