<script setup>
import { computed } from 'vue'
import BaseButton from './BaseButton.vue'
import { track } from '../../lib/tracking.js'

// Único CTA primário do site: sempre leva ao Raio-X. O texto muda por contexto.
const props = defineProps({
  texto: { type: String, default: 'Pedir meu Raio-X do Posicionamento' },
  posicao: { type: String, default: 'topo' },
  origem: { type: String, default: '' },
})
const destino = computed(() => (props.origem ? `/raio-x?de=${props.origem}` : '/raio-x'))
const clicou = () => track('clique_cta', { posicao: props.posicao, origem: props.origem })
</script>

<template>
  <BaseButton :to="destino" @click="clicou">{{ texto }}</BaseButton>
</template>
