<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { comBase } from '../../lib/base.js'
const props = defineProps({ frases: { type: Array, default: () => [] }, intervalo: { type: Number, default: 3800 } })
const atual = ref(0)
const sobre = ref(false)
const foco = ref(false)
const manual = ref(false)
const reduzido = ref(false)
let timer = null
const pausado = () => sobre.value || foco.value || manual.value || reduzido.value
onMounted(() => {
  reduzido.value = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduzido.value || props.frases.length < 2) return
  timer = setInterval(() => { if (!pausado()) atual.value = (atual.value + 1) % props.frases.length }, props.intervalo)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div v-if="frases.length" class="dores" @mouseenter="sobre = true" @mouseleave="sobre = false" @focusin="foco = true" @focusout="foco = false">
    <ul class="dores__lista">
      <li v-for="(f, i) in frases" :key="f.frase" :aria-current="i === atual ? 'true' : undefined" :class="{ 'dores__item--on': i === atual }">
        <button type="button" @click="atual = i">
          <span class="dores__n" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="dores__frase">{{ f.frase }}</span>
        </button>
      </li>
    </ul>
    <div class="dores__foto" aria-hidden="true">
      <img v-for="(f, i) in frases" :key="f.src" :src="comBase(f.src)" alt="" width="800" height="1000" :loading="i === 0 ? 'eager' : 'lazy'" decoding="async" :class="{ 'dores__img--on': i === atual }" :style="{ objectPosition: f.pos }" />
    </div>
    <button v-if="frases.length > 1 && !reduzido" type="button" class="dores__pausa" data-teste="pausar" :aria-pressed="manual ? 'true' : 'false'" @click="manual = !manual">
      {{ manual ? 'Retomar troca automática' : 'Pausar troca automática' }}
    </button>
  </div>
</template>
