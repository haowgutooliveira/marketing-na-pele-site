<script setup>
// rotulo (opcional) aparece acima do título. v-if/v-else não deixa comentário no HTML: sem rótulo, a saída é a de sempre.
defineProps({ itens: { type: Array, required: true } })
</script>

<template>
  <ol class="passos-num">
    <li v-for="(p, i) in itens" :key="p.titulo">
      <span class="passo__n" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
      <div v-if="p.rotulo"
        ><span class="passo__rotulo">{{ p.rotulo }}</span
        ><strong>{{ p.titulo }}</strong
        ><span>{{ p.texto }}</span></div
      >
      <div v-else
        ><strong>{{ p.titulo }}</strong
        ><span>{{ p.texto }}</span></div
      >
    </li>
  </ol>
</template>
