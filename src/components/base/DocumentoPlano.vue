<script setup>
// Capa de documento (o plano que a pessoa recebe): duas folhas atrás, selo, "preparado para", título e sumário
// numerado. Só ilustra a entrega; não tem número de página.
defineProps({
  selo: { type: String, required: true },
  para: { type: String, required: true },
  titulo: { type: String, required: true },
  rotuloSumario: { type: String, default: 'Sumário' },
  itens: { type: Array, required: true }, // [{ numero, texto }]
})
</script>

<template>
  <div class="documento-plano">
    <span class="documento-plano__folha documento-plano__folha--2" aria-hidden="true"></span>
    <span class="documento-plano__folha documento-plano__folha--1" aria-hidden="true"></span>
    <div class="documento-plano__capa">
      <div class="documento-plano__topo">
        <span class="documento-plano__barras" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="documento-plano__selo">{{ selo }}</span>
      </div>
      <p class="documento-plano__para">{{ para }}</p>
      <p class="documento-plano__titulo">{{ titulo }}</p>
      <div v-if="itens.length" class="documento-plano__sumario">
        <span class="documento-plano__rotulo">{{ rotuloSumario }}</span>
        <ol>
          <li v-for="it in itens" :key="it.numero"
            ><b>{{ it.numero }}</b
            ><span>{{ it.texto }}</span></li
          >
        </ol>
      </div>
    </div>
  </div>
</template>
