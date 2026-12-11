<script setup>
// Módulo de abertura: imagem cheia + título + linha de apoio + CTA opcional.
// Estrutura adaptada do Stage do gp-vue-boilerplate (Grabarz & Partner, MIT). Ver THIRD_PARTY_NOTICES.md.
import { useId } from 'vue'
import BaseImagem from './BaseImagem.vue'
import CtaButton from './CtaButton.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  titulo: { type: String, required: true },
  nivel: { type: Number, default: 2, validator: (v) => [1, 2].includes(v) },
  apoio: { type: String, default: '' },
  // { src, alt } ou { src, decorativa: true }
  imagem: { type: Object, required: true },
  // { texto?, posicao? } — sempre leva ao Raio-X (CtaButton)
  cta: { type: Object, default: null },
})
const idTitulo = useId()
</script>

<template>
  <section class="modulo-stage" :aria-labelledby="idTitulo">
    <BaseImagem
      class="modulo-stage__foto"
      :src="imagem.src"
      :alt="imagem.alt"
      :decorativa="!!imagem.decorativa"
      prioridade
    />
    <div class="modulo-stage__in container-larga">
      <component :is="nivel === 1 ? 'h1' : 'h2'" :id="idTitulo" v-reveal>{{ titulo }}</component>
      <p v-if="apoio" v-reveal class="lead">{{ apoio }}</p>
      <div v-if="cta" v-reveal class="acoes">
        <CtaButton v-bind="cta.texto ? { texto: cta.texto } : {}" :posicao="cta.posicao || 'stage'" />
      </div>
    </div>
  </section>
</template>
