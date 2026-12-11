<script setup>
import { comBase } from '../../lib/base.js'
defineProps({ fotos: { type: Array, required: true } })
</script>

<template>
  <div class="pilha">
    <figure v-for="(f, i) in fotos" :key="f.src" class="pilha__foto" :class="`pilha__foto--${i + 1}`">
      <img
        :src="comBase(f.src)"
        :alt="f.alt"
        width="600"
        height="750"
        :loading="i === 0 ? 'eager' : 'lazy'"
        decoding="async"
      />
      <figcaption>{{ f.legenda }}</figcaption>
    </figure>
    <slot name="selo" />
  </div>
</template>
