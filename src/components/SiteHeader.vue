<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import CtaButton from './base/CtaButton.vue'
import BaseButton from './base/BaseButton.vue'
import LogoMarca from './base/LogoMarca.vue'
import { track } from '../lib/tracking.js'
defineProps({ reduzido: Boolean, ctaForm: { type: String, default: '' } }) // ctaForm: âncora do formulário (só no cabeçalho reduzido)
const clicouForm = () => track('clique_cta', { posicao: 'topo-form', origem: '' })

// No celular o menu e o CTA ficam num painel aberto pelo botão. O botão só existe depois do mount: no pré-render
// (e sem JavaScript) o cabeçalho segue com os links e o CTA à vista.
const route = useRoute()
const idPainel = 'menu-principal' // um só cabeçalho por página; um useId mudaria os ids dos goldens
const montado = ref(false)
const aberto = ref(false)
let botao = null // o botão só existe depois do mount (v-for de 0 ou 1 item, para não deixar <!--v-if--> no HTML)
onMounted(() => (montado.value = true))
watch(
  () => route?.fullPath,
  () => (aberto.value = false),
)
const fechar = () => {
  if (!aberto.value) return
  aberto.value = false
  botao?.focus()
}
</script>

<template>
  <header :class="['cab', { 'cab--menu': montado && !reduzido, 'cab--aberto': aberto }]" @keydown.esc="fechar">
    <div class="container cab__in">
      <RouterLink to="/" class="marca" aria-label="Marketing na Pele, página inicial">
        <LogoMarca />
      </RouterLink>
      <template v-if="!reduzido">
        <button
          v-for="n in montado ? [1] : []"
          :key="n"
          :ref="(el) => (botao = el)"
          type="button"
          class="cab__menu"
          aria-label="Menu"
          :aria-expanded="aberto ? 'true' : 'false'"
          :aria-controls="idPainel"
          @click="aberto = !aberto"
        >
          <span aria-hidden="true"></span>
        </button>
        <div :id="idPainel" class="cab__painel" @click="aberto = false">
          <nav aria-label="Principal">
            <ul>
              <li><RouterLink to="/metodo">Método</RouterLink></li>
              <li><RouterLink to="/diagnostico">Diagnóstico</RouterLink></li>
              <li><RouterLink to="/blog">Blog</RouterLink></li>
            </ul>
          </nav>
          <CtaButton texto="Pedir Raio-X" posicao="topo" />
        </div>
      </template>
      <BaseButton v-for="a in reduzido && ctaForm ? [ctaForm] : []" :key="a" :href="a" @click="clicouForm"
        >Pedir Raio-X</BaseButton
      >
    </div>
  </header>
</template>
