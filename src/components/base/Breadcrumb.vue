<script setup>
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <nav class="breadcrumb" aria-label="Você está em">
    <ol>
      <li v-for="(it, i) in items" :key="it.texto">
        <RouterLink v-if="i < items.length - 1 && it.to" :to="it.to">{{ it.texto }}</RouterLink>
        <span v-else aria-current="page">{{ it.texto }}</span>
      </li>
    </ol>
  </nav>
</template>
