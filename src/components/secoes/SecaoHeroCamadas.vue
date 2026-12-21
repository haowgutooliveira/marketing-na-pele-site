<script setup>
// Abertura da /metodo: o ModuloStage (foto de fundo, título, apoio, CTA e link) com a PilhaCamadas na coluna lateral
// (módulo de seção de src/lib/paginas.js).
import { computed } from 'vue'
import ModuloStage from '../base/ModuloStage.vue'
import PilhaCamadas from '../base/PilhaCamadas.vue'

const props = defineProps({
  titulo: { type: String, required: true },
  nivel: { type: Number, default: 1 },
  rotulo: { type: String, default: '' },
  destaque: { type: String, default: '' },
  apoio: { type: String, default: '' },
  imagem: { type: Object, required: true },
  cta: { type: Object, default: null },
  link: { type: Object, default: null },
  camadas: { type: Array, required: true }, // [{ numero, titulo, texto, destaque? }]
})
const stage = computed(() => {
  const { camadas, ...resto } = props // eslint-disable-line no-unused-vars
  return resto
})
</script>

<template>
  <ModuloStage v-bind="stage"><PilhaCamadas :camadas="camadas" /></ModuloStage>
</template>
