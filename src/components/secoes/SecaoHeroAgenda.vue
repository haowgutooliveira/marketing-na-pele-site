<script setup>
// Abertura da Home: o ModuloStage (foto de fundo, título, apoio, CTA e selos) com a AgendaComparativa na coluna
// lateral (módulo de seção de src/lib/paginas.js).
import { computed } from 'vue'
import ModuloStage from '../base/ModuloStage.vue'
import AgendaComparativa from '../base/AgendaComparativa.vue'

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
  agenda: { type: Object, required: true }, // props da AgendaComparativa: { titulo, estados, nota? }
})
const stage = computed(() => {
  const { agenda, ...resto } = props // eslint-disable-line no-unused-vars
  return resto
})
</script>

<template>
  <ModuloStage v-bind="stage"><AgendaComparativa v-bind="agenda" /></ModuloStage>
</template>
