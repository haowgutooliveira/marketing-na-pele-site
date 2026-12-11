<script setup>
// Módulo de figura única: foto na largura do container + legenda opcional (figcaption só se houver legenda).
// Estrutura adaptada do SinglePicture do gp-vue-boilerplate (Grabarz & Partner, MIT). Ver THIRD_PARTY_NOTICES.md.
import { computed } from 'vue'
import BaseImagem from './BaseImagem.vue'
import { vReveal } from '../../lib/reveal.js'
import { imagemValida } from '../../lib/modulos.js'

const props = defineProps({
  // { src, alt } ou { src, decorativa: true }
  imagem: { type: Object, required: true, validator: imagemValida },
  legenda: { type: String, default: '' },
})
const temLegenda = computed(() => props.legenda.trim().length > 0)
</script>

<template>
  <div class="secao modulo-imagem">
    <figure v-reveal class="modulo-imagem__fig container-larga">
      <BaseImagem
        :src="imagem.src"
        :alt="imagem.alt"
        :decorativa="!!imagem.decorativa"
        sizes="(min-width: 1240px) 1240px, 100vw"
      />
      <figcaption v-if="temLegenda">{{ legenda.trim() }}</figcaption>
    </figure>
  </div>
</template>
