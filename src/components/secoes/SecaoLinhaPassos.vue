<script setup>
// O caminho em passos (LinhaPassos), em fundo claro; `destaque` é o fim do título, em azul (módulo de seção de
// src/lib/paginas.js).
import LinhaPassos from '../base/LinhaPassos.vue'
import CtaButton from '../base/CtaButton.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  rotulo: { type: String, default: '' },
  titulo: { type: String, required: true },
  destaque: { type: String, default: '' },
  lead: { type: String, default: '' },
  passos: { type: Array, required: true }, // [{ rotulo, titulo, texto, aqui? }]
  cta: { type: Object, default: null }, // { texto, posicao, origem? }: botão ao Raio-X ao lado do título (opcional)
})
// O espaço antes do destaque vai na interpolação: entre o texto e o <span> o Vue o descartaria.
</script>

<template>
  <section class="secao secao-linha-passos">
    <div class="container">
      <div class="cab-home">
        <div>
          <span v-if="rotulo" class="rotulo">{{ rotulo }}</span>
          <h2 v-reveal
            >{{ destaque ? `${titulo} ` : titulo
            }}<span v-if="destaque" class="secao-linha-passos__destaque">{{ destaque }}</span></h2
          >
        </div>
        <p v-if="lead" v-reveal class="lead">{{ lead }}</p>
        <CtaButton
          v-for="c in cta ? [cta] : []"
          :key="c.posicao"
          :texto="c.texto"
          :posicao="c.posicao"
          :origem="c.origem || ''"
        />
      </div>
      <LinhaPassos v-reveal :passos="passos" />
    </div>
  </section>
</template>
