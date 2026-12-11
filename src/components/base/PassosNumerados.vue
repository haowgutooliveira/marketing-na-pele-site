<script setup>
defineProps({ itens: { type: Array, required: true } })
</script>

<template>
  <ol class="passos-num">
    <li v-for="(p, i) in itens" :key="p.titulo">
      <span class="passo__n" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
      <div
        ><strong>{{ p.titulo }}</strong
        ><span>{{ p.texto }}</span></div
      >
    </li>
  </ol>
</template>
