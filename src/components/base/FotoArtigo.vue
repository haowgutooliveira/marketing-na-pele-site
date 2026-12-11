<script setup>
import BaseImagem from './BaseImagem.vue'
import { ref } from 'vue'
defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  proporcao: { type: String, default: '4/3' },
  largura: { type: Number, default: 800 },
  altura: { type: Number, default: 600 },
  carregamento: { type: String, default: 'lazy' },
  posicao: { type: String, default: '50% 50%' },
  sizes: { type: String, default: '(min-width: 900px) 50vw, 100vw' },
})
const falhou = ref(false)
</script>

<template>
  <div class="foto" :class="{ 'foto--falhou': falhou }" :style="`aspect-ratio: ${proporcao}`">
    <BaseImagem
      :src="src"
      :alt="alt"
      :largura="largura"
      :altura="altura"
      :sizes="sizes"
      :carregamento="carregamento"
      :style="{ objectPosition: posicao }"
      @error="falhou = true"
    />
  </div>
</template>
