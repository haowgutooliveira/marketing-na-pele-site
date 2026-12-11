<script setup>
import CtaButton from './CtaButton.vue'
import { comBase } from '../../lib/base.js'
defineProps({
  titulo: { type: String, required: true },
  foto: { type: String, required: true },
  texto: { type: String, default: 'Pedir meu Raio-X gratuito' },
  origem: { type: String, default: '' },
  posicao: { type: String, default: 'banner' },
})
</script>

<template>
  <aside class="banner-cta">
    <img :src="comBase(foto)" alt="" width="1200" height="600" loading="lazy" decoding="async" />
    <div class="banner-cta__in">
      <p class="banner-cta__titulo">{{ titulo }}</p>
      <CtaButton :texto="texto" :origem="origem" :posicao="posicao" />
    </div>
  </aside>
</template>
