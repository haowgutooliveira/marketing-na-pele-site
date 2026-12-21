<script setup>
// Linha do tempo em passos: marcador numerado, rótulo, título e texto. O passo com `aqui` fica em destaque, com o
// selo "Você está aqui" (v-for sobre lista de 0 ou 1 item, para não deixar <!--v-if--> no HTML dos outros passos).
defineProps({
  passos: { type: Array, required: true }, // [{ rotulo, titulo, texto, aqui? }]
})
const lista = (v) => (v ? [v] : [])
</script>

<template>
  <ol v-if="passos.length" class="linha-passos">
    <li
      v-for="(p, i) in passos"
      :key="p.titulo"
      :class="['linha-passos__item', { 'linha-passos__item--aqui': p.aqui }]"
    >
      <span class="linha-passos__marca"
        ><b class="linha-passos__n">{{ i + 1 }}</b
        ><i class="linha-passos__fio" aria-hidden="true"></i
      ></span>
      <span v-for="a in lista(p.aqui)" :key="a" class="linha-passos__aqui">Você está aqui</span>
      <span class="linha-passos__rotulo">{{ p.rotulo }}</span>
      <h3>{{ p.titulo }}</h3>
      <p>{{ p.texto }}</p>
    </li>
  </ol>
</template>
