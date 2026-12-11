<script setup>
import BaseImagem from './BaseImagem.vue'
defineProps({ fotos: { type: Array, required: true } })
</script>

<template>
  <div class="pilha">
    <figure v-for="(f, i) in fotos" :key="f.src" class="pilha__foto" :class="`pilha__foto--${i + 1}`">
      <BaseImagem
        :src="f.src"
        :alt="f.alt"
        :largura="600"
        :altura="750"
        sizes="(min-width: 900px) 22vw, 45vw"
        :prioridade="i === 0"
      />
      <figcaption>{{ f.legenda }}</figcaption>
    </figure>
    <slot name="selo" />
  </div>
</template>
