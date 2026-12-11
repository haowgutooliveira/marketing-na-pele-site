<script setup>
import BaseImagem from './BaseImagem.vue'
import { ref, onMounted, onBeforeUnmount } from 'vue'
const props = defineProps({ frases: { type: Array, default: () => [] }, intervalo: { type: Number, default: 3800 } })
// Inclinação e deslocamento de cada polaroide na pilha (fixos: o mesmo HTML no pré-render e no navegador)
const POSES = [
  { r: -7, x: -9, y: 4 },
  { r: 5, x: 8, y: -5 },
  { r: -3, x: -4, y: 7 },
  { r: 8, x: 10, y: 3 },
  { r: -9, x: -8, y: -4 },
  { r: 3, x: 3, y: 6 },
]
const pose = (i) => POSES[i % POSES.length]
const atual = ref(0)
const sobre = ref(false)
const foco = ref(false)
const manual = ref(false)
const reduzido = ref(false)
let timer = null
const pausado = () => sobre.value || foco.value || manual.value || reduzido.value
// Clique de mouse não deve deixar o foco preso no botão (senão a troca pararia para sempre);
// Enter/Espaço (detail 0) mantêm o foco: quem usa teclado continua pausado.
function entrar(i) {
  sobre.value = true
  atual.value = i
}
function escolher(e, i) {
  atual.value = i
  if (e.detail > 0) {
    foco.value = false
    e.currentTarget.blur?.()
  }
}
onMounted(() => {
  reduzido.value = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduzido.value || props.frases.length < 2) return
  timer = setInterval(() => {
    if (!pausado()) atual.value = (atual.value + 1) % props.frases.length
  }, props.intervalo)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div v-if="frases.length" class="mural" @focusin="foco = true" @focusout="foco = false">
    <div class="mural__pilha" aria-hidden="true" @mouseenter="sobre = true" @mouseleave="sobre = false">
      <figure
        v-for="(f, i) in frases"
        :key="f.src"
        class="mural__polaroide"
        :class="{ 'mural__polaroide--topo': i === atual }"
        :style="{ '--r': pose(i).r + 'deg', '--x': pose(i).x + '%', '--y': pose(i).y + '%' }"
      >
        <BaseImagem
          :src="f.src"
          decorativa
          :largura="600"
          :altura="750"
          sizes="(min-width: 900px) 30vw, 70vw"
          :carregamento="i === 0 ? 'eager' : 'lazy'"
          :style="{ objectPosition: f.pos }"
        />
      </figure>
    </div>
    <ul class="mural__frases">
      <li
        v-for="(f, i) in frases"
        :key="f.frase"
        class="mural__frase"
        :class="[
          i < Math.ceil(frases.length / 2) ? 'mural__frase--esq' : 'mural__frase--dir',
          `mural__frase--${i + 1}`,
        ]"
        :aria-current="i === atual ? 'true' : undefined"
      >
        <button
          type="button"
          @click="escolher($event, i)"
          @focus="atual = i"
          @mouseenter="entrar(i)"
          @mouseleave="sobre = false"
          >{{ f.frase }}</button
        >
      </li>
    </ul>
    <button
      v-if="frases.length > 1 && !reduzido"
      type="button"
      class="mural__pausa"
      data-teste="pausar"
      :aria-pressed="manual ? 'true' : 'false'"
      @click="manual = !manual"
    >
      {{ manual ? 'Retomar troca automática' : 'Pausar troca automática' }}
    </button>
  </div>
</template>
