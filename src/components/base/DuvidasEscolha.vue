<script setup>
// "Qual destas dúvidas é a sua?": cada dúvida aponta a parte do plano que responde. No pré-render (servidor) e antes
// de o JS montar, as dúvidas aparecem em lista com a resposta; os botões só ligam depois que o componente monta.
import { computed, onMounted, ref } from 'vue'

const props = defineProps({
  titulo: { type: String, required: true }, // nome acessível do grupo de dúvidas
  rotuloResposta: { type: String, default: 'A resposta está em' },
  duvidas: { type: Array, required: true }, // [{ texto, numero, secao, resposta }]
})

const montado = ref(false)
const atual = ref(0)
onMounted(() => {
  montado.value = true
})
const dados = computed(() => props.duvidas[atual.value])
const numeros = computed(() => [...new Set(props.duvidas.map((d) => d.numero))].sort())
</script>

<template>
  <div v-if="duvidas.length" class="duvidas-escolha">
    <ul v-if="!montado" class="duvidas-escolha__lista">
      <li v-for="d in duvidas" :key="d.texto">
        <strong>“{{ d.texto }}”</strong>
        <span class="duvidas-escolha__ref">{{ rotuloResposta }} {{ d.numero }} · {{ d.secao }}</span>
        <span>{{ d.resposta }}</span>
      </li>
    </ul>
    <template v-else>
      <div class="duvidas-escolha__opcoes" role="group" :aria-label="titulo">
        <button
          v-for="(d, i) in duvidas"
          :key="d.texto"
          type="button"
          class="duvidas-escolha__opcao"
          :aria-pressed="i === atual ? 'true' : 'false'"
          @click="atual = i"
        >
          <span>“{{ d.texto }}”</span>
          <span class="duvidas-escolha__seta" aria-hidden="true">{{ i === atual ? '→' : '+' }}</span>
        </button>
      </div>
      <div class="duvidas-escolha__painel" role="status">
        <span class="duvidas-escolha__rotulo">{{ rotuloResposta }}</span>
        <p class="duvidas-escolha__ref-atual"
          ><strong class="duvidas-escolha__n">{{ dados.numero }}</strong
          ><strong class="duvidas-escolha__secao">{{ dados.secao }}</strong></p
        >
        <p class="duvidas-escolha__resposta">{{ dados.resposta }}</p>
        <div class="duvidas-escolha__trilha" aria-hidden="true"
          ><i v-for="n in numeros" :key="n" :class="{ 'duvidas-escolha__trilha--ativa': n === dados.numero }"></i
        ></div>
      </div>
    </template>
  </div>
</template>
