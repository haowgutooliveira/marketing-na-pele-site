<script setup>
// Módulo texto + imagem lado a lado. A imagem troca de lado só no CSS: no DOM o texto vem sempre primeiro.
// Estrutura adaptada do TextImage do gp-vue-boilerplate (Grabarz & Partner, MIT). Ver THIRD_PARTY_NOTICES.md.
import { computed, useId } from 'vue'
import BaseImagem from './BaseImagem.vue'
import { markdownSeguro } from '../../lib/markdown.js'
import { vReveal } from '../../lib/reveal.js'
import { imagemValida, textoPreenchido } from '../../lib/modulos.js'

const props = defineProps({
  titulo: { type: String, required: true, validator: textoPreenchido },
  texto: { type: String, required: true },
  // { src, alt } ou { src, decorativa: true }
  imagem: { type: Object, required: true, validator: imagemValida },
  lado: { type: String, default: 'direita', validator: (v) => ['esquerda', 'direita'].includes(v) },
})
const idTitulo = useId()
const temTitulo = computed(() => textoPreenchido(props.titulo))
const html = computed(() => markdownSeguro(props.texto))
</script>

<template>
  <section
    class="secao modulo-texto-imagem"
    :class="`modulo-texto-imagem--${lado}`"
    :aria-labelledby="temTitulo ? idTitulo : undefined"
  >
    <div class="modulo-texto-imagem__in container-larga">
      <div class="modulo-texto-imagem__texto">
        <h2 v-if="temTitulo" :id="idTitulo" v-reveal>{{ titulo }}</h2>
        <!-- eslint-disable-next-line vue/no-v-html -- markdownSeguro: html:false, sem HTML cru do conteúdo -->
        <div v-reveal class="corpo" v-html="html" />
      </div>
      <div v-reveal class="modulo-texto-imagem__foto">
        <BaseImagem
          :src="imagem.src"
          :alt="imagem.alt"
          :decorativa="!!imagem.decorativa"
          sizes="(min-width: 900px) 50vw, 100vw"
        />
      </div>
    </div>
  </section>
</template>
