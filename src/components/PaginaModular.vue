<script setup>
// Renderiza uma página montada por JSON: aplica o SEO e os módulos na ordem, sem wrapper extra
// (o HTML fica igual ao da view escrita à mão). Recebe o retorno de validarPagina() (src/lib/paginas.js).
import { COMPONENTES } from './paginaModularComponentes.js'
import { useSeo, cfgSeo } from '../composables/useSeo.js'
import { schemaOrganizacao } from '../lib/seo.js'

// nome em seo.jsonld (lista permitida em lib/paginas.js) → schema montado com a config do site
const SCHEMAS = { organizacao: () => schemaOrganizacao(cfgSeo) }

const props = defineProps({
  // { arquivo, seo, modulos: [{ chave, componente, props }] }
  pagina: { type: Object, required: true },
})
const { titulo, descricao, caminho, noindex, tipo, jsonld = [] } = props.pagina.seo
useSeo({ titulo, descricao, caminho, noindex, tipo, jsonld: jsonld.map((nome) => SCHEMAS[nome]()) })
</script>

<template>
  <component :is="COMPONENTES[m.componente]" v-for="m in pagina.modulos" :key="m.chave" v-bind="m.props" />
</template>
