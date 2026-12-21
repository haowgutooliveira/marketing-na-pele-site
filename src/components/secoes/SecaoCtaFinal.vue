<script setup>
// CTA final com foto de fundo (módulo de seção de src/lib/paginas.js). HTML idêntico ao das views escritas à mão.
import BaseImagem from '../base/BaseImagem.vue'
import BaseButton from '../base/BaseButton.vue'
import CtaButton from '../base/CtaButton.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  foto: { type: String, required: true }, // fundo decorativo
  titulo: { type: String, required: true },
  destaque: { type: String, default: '' }, // fim do H2, em amarelo (opcional)
  texto: { type: String, required: true },
  rotulo: { type: String, default: '' }, // acima do título (opcional)
  cta: { type: Object, required: true }, // { texto?, posicao } ou { texto, href } (âncora na própria página)
})
// No H2, o espaço antes do destaque vai na interpolação: entre <template v-if> e <span> o Vue o descartaria.
</script>

<template>
  <section class="cta-final">
    <BaseImagem :src="foto" decorativa :largura="1600" :altura="900" />
    <div v-reveal class="container">
      <span v-for="r in rotulo ? [rotulo] : []" :key="r" class="rotulo rotulo--amarelo rotulo--escuro">{{ r }}</span>
      <h2
        >{{ destaque ? `${titulo} ` : titulo
        }}<span v-if="destaque" style="color: var(--amarelo)">{{ destaque }}</span></h2
      >
      <p>{{ texto }}</p>
      <BaseButton v-if="cta.href" :href="cta.href">{{ cta.texto }}</BaseButton>
      <CtaButton v-else :texto="cta.texto" :posicao="cta.posicao" />
    </div>
  </section>
</template>
