<script setup>
// Imagem responsiva: <picture> com AVIF e WebP gerados no build (scripts/imagens.js).
// Inspirada no BoosterPicture do gp-vue-boilerplate (Grabarz & Partner, MIT). Ver THIRD_PARTY_NOTICES.md.
import { computed, useAttrs } from 'vue'
import manifesto from '../../data/imagens.json'
import { FORMATOS, srcsetDe } from '../../lib/imagens.js'
import { comBase } from '../../lib/base.js'

defineOptions({ inheritAttrs: false })
const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: undefined },
  decorativa: { type: Boolean, default: false },
  largura: { type: Number, default: undefined },
  altura: { type: Number, default: undefined },
  sizes: { type: String, default: '100vw' },
  prioridade: { type: Boolean, default: false },
  carregamento: { type: String, default: 'lazy', validator: (v) => ['lazy', 'eager'].includes(v) },
})
const attrs = useAttrs()

const info = computed(() => manifesto[props.src])
if (import.meta.env.DEV) {
  if (props.alt === undefined && !props.decorativa) {
    throw new Error(`BaseImagem ${props.src}: informe alt (texto) ou decorativa`)
  }
  if (!info.value && (props.largura === undefined || props.altura === undefined)) {
    throw new Error(`BaseImagem ${props.src}: foto fora do manifesto de imagens; informe largura e altura`)
  }
}
const fontes = computed(() =>
  info.value
    ? FORMATOS.map((f) => ({ tipo: `image/${f}`, srcset: srcsetDe(props.src, info.value.w, f, comBase) }))
    : [],
)
const img = computed(() => ({
  ...attrs,
  src: comBase(props.src),
  alt: props.decorativa ? '' : (props.alt ?? ''),
  width: props.largura ?? info.value?.w,
  height: props.altura ?? info.value?.h,
  loading: props.prioridade ? 'eager' : props.carregamento,
  decoding: 'async',
  fetchpriority: props.prioridade ? 'high' : undefined,
}))
</script>

<template>
  <picture v-if="fontes.length"
    ><source v-for="f in fontes" :key="f.tipo" :type="f.tipo" :srcset="f.srcset" :sizes="sizes" /><img v-bind="img"
  /></picture>
  <img v-else v-bind="img" />
</template>
