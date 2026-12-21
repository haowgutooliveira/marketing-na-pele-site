<script setup>
// O caminho para trabalhar com a gente (Raio-X → Diagnóstico → projeto), em fundo azul. O passo com `cta` leva ao
// Raio-X pelo CtaButton (rastreado); os outros têm um link interno (módulo de seção de src/lib/paginas.js).
import CardsCaminho from '../base/CardsCaminho.vue'
import CtaButton from '../base/CtaButton.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  rotulo: { type: String, default: '' },
  titulo: { type: String, required: true },
  // [{ selo?, meta, titulo, texto, destaque?, cta?: { texto?, posicao? }, link?: { texto, para } }]
  passos: { type: Array, required: true },
  nota: { type: String, default: '' },
  fundo: { type: String, default: 'azul', validator: (v) => ['azul', 'claro'].includes(v) },
})
</script>

<template>
  <section :class="['secao', fundo === 'azul' ? 'secao--azul' : 'secao-caminho--claro', 'secao-caminho']">
    <div class="container">
      <span v-if="rotulo" :class="['rotulo', { 'rotulo--amarelo': fundo === 'azul' }]">{{ rotulo }}</span>
      <h2 v-reveal>{{ titulo }}</h2>
      <CardsCaminho v-reveal :passos="passos">
        <template #acao="{ passo }">
          <CtaButton
            v-if="passo.cta"
            v-bind="passo.cta.texto ? { texto: passo.cta.texto } : {}"
            :posicao="passo.cta.posicao || 'caminho'"
          />
          <RouterLink v-else class="cards-caminho__link" :to="passo.link.para">{{ passo.link.texto }}</RouterLink>
        </template>
      </CardsCaminho>
      <p v-if="nota" class="secao-caminho__nota">{{ nota }}</p>
    </div>
  </section>
</template>
