<script setup>
import { ref } from 'vue'
import { comBase } from '../../lib/base.js'
defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  proporcao: { type: String, default: '4/3' },
  largura: { type: Number, default: 800 },
  altura: { type: Number, default: 600 },
  carregamento: { type: String, default: 'lazy' },
  posicao: { type: String, default: '50% 50%' },
})
const falhou = ref(false)
</script>

<template>
  <div class="foto" :class="{ 'foto--falhou': falhou }" :style="`aspect-ratio: ${proporcao}`">
    <img
      :src="comBase(src)"
      :alt="alt"
      :width="largura"
      :height="altura"
      :loading="carregamento"
      decoding="async"
      :style="{ objectPosition: posicao }"
      @error="falhou = true"
    />
  </div>
</template>
