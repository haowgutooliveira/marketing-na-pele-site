<script setup>
// A causa ("É para quem o seu perfil fala"): texto à esquerda e itens numerados à direita, em fundo escuro
// (módulo de seção de src/lib/paginas.js).
import CtaButton from '../base/CtaButton.vue'
import { vReveal } from '../../lib/reveal.js'

defineProps({
  rotulo: { type: String, default: '' },
  titulo: { type: String, required: true },
  texto: { type: String, required: true },
  cta: { type: Object, default: null }, // { texto?, posicao? } → CtaButton (Raio-X)
  itens: { type: Array, default: () => [] }, // [{ numero, texto }]
  // parágrafo em destaque depois do texto; v-for sobre lista de 0 ou 1 item (em vez de v-if) não deixa <!--v-if--> no HTML
  fecho: { type: String, default: '' },
})
</script>

<template>
  <section class="secao secao--escura secao-causa">
    <div class="container secao-causa__grade">
      <div>
        <span v-if="rotulo" class="rotulo rotulo--amarelo rotulo--escuro">{{ rotulo }}</span>
        <h2 v-reveal>{{ titulo }}</h2>
        <p class="lead">{{ texto }}</p>
        <p v-for="f in fecho ? [fecho] : []" :key="f" class="secao-causa__fecho">{{ f }}</p>
        <div v-if="cta" class="acoes"
          ><CtaButton v-bind="cta.texto ? { texto: cta.texto } : {}" :posicao="cta.posicao || 'causa'"
        /></div>
      </div>
      <ul v-if="itens.length" class="secao-causa__itens">
        <li v-for="it in itens" :key="it.numero" v-reveal class="secao-causa__item">
          <strong aria-hidden="true">{{ it.numero }}</strong><span>{{ it.texto }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
