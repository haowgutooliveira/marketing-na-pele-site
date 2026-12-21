<script setup>
import BaseImagem from './BaseImagem.vue'
import CtaButton from './CtaButton.vue'
defineProps({
  titulo: { type: String, required: true },
  foto: { type: String, required: true },
  texto: { type: String, default: 'Pedir meu Raio-X do Posicionamento' },
  origem: { type: String, default: '' },
  posicao: { type: String, default: 'banner' },
  // linha curta abaixo do botão (ex.: "Gratuito. Análise individual. Resposta em até 5 dias úteis.")
  nota: { type: String, default: '' },
})
</script>

<template>
  <aside class="banner-cta">
    <BaseImagem :src="foto" decorativa :largura="1200" :altura="600" />
    <div class="banner-cta__in">
      <p class="banner-cta__titulo">{{ titulo }}</p>
      <CtaButton :texto="texto" :origem="origem" :posicao="posicao" />
      <p v-if="nota" class="banner-cta__nota">{{ nota }}</p>
    </div>
  </aside>
</template>
