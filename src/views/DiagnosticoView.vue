<script setup>
import PaginaModular from '../components/PaginaModular.vue'
import { pagina } from '../content/paginas/index.js'
</script>

<template>
  <PaginaModular :pagina="pagina('diagnostico')" />
</template>
