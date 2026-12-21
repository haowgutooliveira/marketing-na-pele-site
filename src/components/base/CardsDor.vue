<script setup>
import BaseImagem from './BaseImagem.vue'
// Grade de cards com foto (decorativa, em P&B) e uma frase que o cliente diria.
defineProps({ frases: { type: Array, default: () => [] } }) // [{ frase, src, pos? }]
</script>

<template>
  <div v-if="frases.length" class="cards-dor">
    <figure v-for="f in frases" :key="f.frase" class="cards-dor__card">
      <BaseImagem
        :src="f.src"
        decorativa
        :largura="700"
        :altura="933"
        sizes="(min-width: 1000px) 300px, 50vw"
        :style="f.pos ? { objectPosition: f.pos } : undefined"
      />
      <figcaption>{{ f.frase }}</figcaption>
    </figure>
  </div>
</template>
