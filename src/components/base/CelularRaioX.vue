<script setup>
import { computed } from 'vue'
import BaseImagem from './BaseImagem.vue'
// Celular com um perfil sendo "escaneado": grade de fotos, linha de varredura e marcadores de achado.
// Decorativo: os marcadores não têm texto de achado (o site não mostra Raio-X de exemplo).
const props = defineProps({
  fotos: { type: Array, default: () => [] }, // caminhos em /fotos (até 9)
  avatar: { type: String, default: '' },
  handle: { type: String, default: '@seu.perfil' },
  achados: { type: Number, default: 3 },
  legenda: { type: String, default: '' },
})
const grade = computed(() => props.fotos.slice(0, 9))
const pinos = computed(() => Array.from({ length: props.achados }, (_, i) => String(i + 1).padStart(2, '0')))
</script>

<template>
  <div class="celular-rx">
    <div class="celular-rx__aparelho" aria-hidden="true">
      <div class="celular-rx__tela">
        <div class="celular-rx__perfil">
          <BaseImagem v-if="avatar" :src="avatar" decorativa :largura="160" :altura="160" class="celular-rx__avatar" />
          <div class="celular-rx__bio"
            ><strong>{{ handle }}</strong
            ><span></span><span></span
          ></div>
        </div>
        <div class="celular-rx__grade">
          <BaseImagem v-for="f in grade" :key="f" :src="f" decorativa :largura="400" :altura="500" sizes="130px" />
        </div>
        <span class="celular-rx__veu"></span>
        <span class="celular-rx__scan"></span>
      </div>
      <span v-for="(n, i) in pinos" :key="n" :class="['celular-rx__achado', `celular-rx__achado--${(i % 3) + 1}`]"
        ><span class="celular-rx__tag">Achado {{ n }}<span class="celular-rx__velado"></span></span
        ><span class="celular-rx__pino">{{ i + 1 }}</span></span
      >
    </div>
    <p v-if="legenda" class="celular-rx__legenda">{{ legenda }}</p>
  </div>
</template>
