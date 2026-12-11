<script setup>
import BaseImagem from './BaseImagem.vue'
import CtaButton from './CtaButton.vue'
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
    <BaseImagem :src="foto" decorativa :largura="1200" :altura="600" />
    <div class="banner-cta__in">
      <p class="banner-cta__titulo">{{ titulo }}</p>
      <CtaButton :texto="texto" :origem="origem" :posicao="posicao" />
    </div>
  </aside>
</template>
