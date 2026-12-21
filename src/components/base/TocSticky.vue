<script setup>
import { ref, onMounted } from 'vue'
defineProps({ items: { type: Array, default: () => [] }, ativo: { type: String, default: '' } })
// Aberto no pré-render (sem JS tudo fica visível); depois do mount, recolhe em telas estreitas.
const aberto = ref(true)
onMounted(() => {
  if (typeof matchMedia === 'function') aberto.value = matchMedia('(min-width: 1180px)').matches
})
</script>

<template>
  <nav v-if="items.length" class="toc" aria-label="Neste artigo">
    <details :open="aberto">
      <summary>Neste artigo</summary>
      <ol>
        <li v-for="it in items" :key="it.id">
          <a :href="`#${it.id}`" :aria-current="ativo === it.id ? 'true' : undefined">{{ it.texto }}</a>
        </li>
      </ol>
    </details>
  </nav>
</template>
