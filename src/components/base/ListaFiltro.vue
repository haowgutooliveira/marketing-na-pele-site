<script setup>
// Lista "é para você se" / "não é para você se". A variante muda só o visual.
defineProps({
  titulo: { type: String, required: true },
  itens: { type: Array, required: true }, // [texto]
  variante: { type: String, default: 'sim', validator: (v) => ['sim', 'nao'].includes(v) },
})
</script>

<template>
  <div :class="['lista-filtro', `lista-filtro--${variante}`]">
    <p class="lista-filtro__titulo">{{ titulo }}</p>
    <ul>
      <li v-for="it in itens" :key="it">{{ it }}</li>
    </ul>
  </div>
</template>
