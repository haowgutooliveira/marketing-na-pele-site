<script setup>
import { computed } from 'vue'
const props = defineProps({ tipo: { type: String, default: 'info' } })
const papel = computed(() => (props.tipo === 'erro' ? 'alert' : 'status'))
</script>

<template>
  <div :class="['alerta', `alerta--${tipo}`]" :role="papel"><slot /></div>
</template>
