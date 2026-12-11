<script setup>
// Topo da tela Diagnóstico (módulo de seção de src/lib/paginas.js). HTML idêntico ao da antiga DiagnosticoView.
import CtaButton from '../base/CtaButton.vue'
import HeroEscuro from '../base/HeroEscuro.vue'
import FotoArtigo from '../base/FotoArtigo.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  rotulo: { type: String, required: true },
  titulo: { type: String, required: true },
  destaque: { type: String, required: true }, // fim do H1, em amarelo
  lead: { type: String, required: true },
  cta: { type: Object, required: true }, // { texto, posicao }
  foto: { type: Object, required: true }, // { src, alt }
})
</script>

<template>
  <HeroEscuro>
    <span v-reveal class="rotulo rotulo--amarelo rotulo--escuro">{{ rotulo }}</span>
    <h1 v-reveal
      >{{ titulo }} <span style="color: var(--amarelo)">{{ destaque }}</span></h1
    >
    <p v-reveal class="lead">{{ lead }}</p>
    <div v-reveal class="acoes"><CtaButton :texto="cta.texto" :posicao="cta.posicao" /></div>
    <template #lateral
      ><FotoArtigo
        v-reveal
        :src="foto.src"
        :alt="foto.alt"
        proporcao="4/5"
        :largura="800"
        :altura="1000"
        carregamento="eager"
    /></template>
  </HeroEscuro>
</template>
