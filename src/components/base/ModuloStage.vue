<script setup>
// Módulo de abertura: imagem cheia + título + linha de apoio + CTA opcional.
// Estrutura adaptada do Stage do gp-vue-boilerplate (Grabarz & Partner, MIT). Ver THIRD_PARTY_NOTICES.md.
import { computed, useId } from 'vue'
import BaseImagem from './BaseImagem.vue'
import CtaButton from './CtaButton.vue'
import BaseButton from './BaseButton.vue'
import TracoMarca from './TracoMarca.vue'
import { vReveal } from '../../lib/reveal.js'
import { imagemValida, textoPreenchido } from '../../lib/modulos.js'

const props = defineProps({
  titulo: { type: String, required: true, validator: textoPreenchido },
  nivel: { type: Number, default: 2, validator: (v) => [1, 2].includes(v) },
  // linha curta em caixa alta acima do título (ex.: "Marketing de performance para tatuagem")
  rotulo: { type: String, default: '' },
  // fim do título em amarelo com o traço da marca (ex.: "clientes certos.")
  destaque: { type: String, default: '' },
  apoio: { type: String, default: '' },
  // { src, alt } ou { src, decorativa: true }
  imagem: { type: Object, required: true, validator: imagemValida },
  // { texto?, posicao? } — sempre leva ao Raio-X (CtaButton)
  cta: { type: Object, default: null },
  // { texto, para } — link interno secundário ao lado do CTA (o "link" do Stage/TextImage do template)
  link: { type: Object, default: null },
  // frases curtas com ✓ abaixo das ações (ex.: "Começa grátis")
  selos: { type: Array, default: () => [] },
})
// Selos e coluna lateral (slot padrão) usam v-for sobre uma lista de 0 ou 1 item em vez de v-if: sem eles, o Vue
// não deixa o comentário <!--v-if--> no HTML, e as páginas que não os usam continuam idênticas (golden).
const listaSelos = computed(() => (props.selos.length ? [props.selos] : []))
const idTitulo = useId()
const temTitulo = computed(() => textoPreenchido(props.titulo))
</script>

<template>
  <section
    :class="['modulo-stage', { 'modulo-stage--com-lateral': $slots.default }]"
    :aria-labelledby="temTitulo ? idTitulo : undefined"
  >
    <BaseImagem
      class="modulo-stage__foto"
      :src="imagem.src"
      :alt="imagem.alt"
      :decorativa="!!imagem.decorativa"
      prioridade
    />
    <div class="modulo-stage__in container-larga">
      <span v-if="rotulo" v-reveal class="rotulo rotulo--amarelo rotulo--escuro">{{ rotulo }}</span>
      <component :is="nivel === 1 ? 'h1' : 'h2'" v-if="temTitulo" :id="idTitulo" v-reveal
        >{{ destaque ? `${titulo} ` : titulo }}<span v-if="destaque" class="traco">{{ destaque }}<TracoMarca /></span
      ></component>
      <p v-if="apoio" v-reveal class="lead">{{ apoio }}</p>
      <div v-if="cta || link" v-reveal class="acoes">
        <CtaButton v-if="cta" v-bind="cta.texto ? { texto: cta.texto } : {}" :posicao="cta.posicao || 'stage'" />
        <BaseButton v-if="link" :to="link.para" variante="secundario">{{ link.texto }}</BaseButton>
      </div>
      <ul v-for="lista in listaSelos" :key="lista.length" class="modulo-stage__selos">
        <li v-for="s in lista" :key="s">{{ s }}</li>
      </ul>
      <div v-for="n in $slots.default ? [1] : []" :key="n" class="modulo-stage__lateral"><slot /></div>
    </div>
  </section>
</template>
