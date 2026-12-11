<script setup>
import { computed } from 'vue'
const props = defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: '' },
  variante: { type: String, default: 'primario' },
  type: { type: String, default: 'button' },
  desabilitado: Boolean,
})
const classe = computed(() => ['btn', `btn--${props.variante}`])
</script>

<template>
  <RouterLink v-if="to" :to="to" :class="classe"><slot /></RouterLink>
  <a v-else-if="href" :href="href" :class="classe"><slot /></a>
  <button v-else :type="type" :class="classe" :disabled="desabilitado"><slot /></button>
</template>
