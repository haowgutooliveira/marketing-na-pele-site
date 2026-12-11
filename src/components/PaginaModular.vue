<script setup>
// Renderiza uma página montada por JSON: aplica o SEO e os módulos na ordem, sem wrapper extra
// (o HTML fica igual ao da view escrita à mão). Recebe o retorno de validarPagina() (src/lib/paginas.js).
import { COMPONENTES } from './paginaModularComponentes.js'
import { useSeo } from '../composables/useSeo.js'

const props = defineProps({
  // { arquivo, seo, modulos: [{ chave, componente, props }] }
  pagina: { type: Object, required: true },
})
const { titulo, descricao, caminho, noindex, tipo } = props.pagina.seo
useSeo({ titulo, descricao, caminho, noindex, tipo })
</script>

<template>
  <component :is="COMPONENTES[m.componente]" v-for="m in pagina.modulos" :key="m.chave" v-bind="m.props" />
</template>
