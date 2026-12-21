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
  rotulo: { type: String, default: '' }, // acima do título
  itens: { type: Array, default: () => [] }, // o que a pessoa recebe, com ✓
})
</script>

<template>
  <aside class="banner-cta">
    <BaseImagem :src="foto" decorativa :largura="1200" :altura="600" />
    <div class="banner-cta__in">
      <span v-for="r in rotulo ? [rotulo] : []" :key="r" class="rotulo rotulo--amarelo rotulo--escuro">{{ r }}</span>
      <p class="banner-cta__titulo">{{ titulo }}</p>
      <ul v-for="l in itens.length ? [itens] : []" :key="l.length" class="banner-cta__itens">
        <li v-for="it in l" :key="it">{{ it }}</li>
      </ul>
      <CtaButton :texto="texto" :origem="origem" :posicao="posicao" />
      <p v-if="nota" class="banner-cta__nota">{{ nota }}</p>
    </div>
  </aside>
</template>
