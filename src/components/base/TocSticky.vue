<script setup>
defineProps({ items: { type: Array, default: () => [] }, ativo: { type: String, default: '' } })
</script>

<template>
  <nav v-if="items.length" class="toc" aria-label="Neste artigo">
    <details open>
      <summary>Neste artigo</summary>
      <ol>
        <li v-for="it in items" :key="it.id">
          <a :href="`#${it.id}`" :aria-current="ativo === it.id ? 'true' : undefined">{{ it.texto }}</a>
        </li>
      </ol>
    </details>
  </nav>
</template>
