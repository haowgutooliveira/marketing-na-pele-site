<script setup>
import { ref, onMounted } from 'vue'
import { lerConsentimento, salvarConsentimento } from '../../lib/tracking.js'

const emit = defineEmits(['escolha'])
const visivel = ref(false)
onMounted(() => {
  visivel.value = lerConsentimento(window.localStorage) === null
})

function escolher(valor) {
  salvarConsentimento(window.localStorage, valor)
  visivel.value = false
  emit('escolha', valor)
}
</script>

<template>
  <div v-if="visivel" class="consent" role="dialog" aria-label="Privacidade">
    <p
      >Usamos medição para entender quais artigos ajudam os tatuadores. Você pode recusar sem perder nada no site.
      <RouterLink to="/privacidade">Política de privacidade</RouterLink></p
    >
    <div class="consent__acoes">
      <button type="button" class="btn btn--secundario" @click="escolher('recusado')">Recusar</button>
      <button type="button" class="btn btn--secundario" @click="escolher('aceito')">Aceitar</button>
    </div>
  </div>
</template>
