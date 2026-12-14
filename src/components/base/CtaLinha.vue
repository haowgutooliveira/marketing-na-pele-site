<script setup>
import { computed } from 'vue'
import { track } from '../../lib/tracking.js'

// CTA discreto em uma linha (frase + link) que leva ao Raio-X. Para o topo de artigo e outros pontos
// onde um banner seria pesado demais. O link sempre vai para /raio-x, com a origem em ?de=.
const props = defineProps({
  frase: { type: String, default: 'Prefere que a gente olhe o seu perfil?' },
  texto: { type: String, default: 'Pedir o Raio-X do Posicionamento gratuito' },
  posicao: { type: String, default: 'linha' },
  origem: { type: String, default: '' },
})
const destino = computed(() => (props.origem ? `/raio-x?de=${props.origem}` : '/raio-x'))
const clicou = () => track('clique_cta', { posicao: props.posicao, origem: props.origem })
</script>

<template>
  <p class="cta-linha">
    <span v-if="frase" class="cta-linha__frase">{{ frase }}</span>
    <RouterLink class="cta-linha__link" :to="destino" @click="clicou">{{ texto }}</RouterLink>
  </p>
</template>
