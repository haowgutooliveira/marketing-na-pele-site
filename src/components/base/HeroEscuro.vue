<script setup>
defineProps({ palavra: { type: String, default: '' } })
</script>

<template>
  <section class="hero-escuro">
    <p v-if="palavra" class="hero-escuro__palavra" aria-hidden="true">{{ palavra }}</p>
    <div class="hero-escuro__in container-larga">
      <div class="hero-escuro__texto"><slot /></div>
      <div v-if="$slots.lateral" class="hero-escuro__lateral"><slot name="lateral" /></div>
    </div>
  </section>
</template>
