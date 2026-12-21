<script setup>
// Cartões-link de escolha (ex.: a dor do leitor e o tema do blog). O item `atual` leva aria-current="page".
defineProps({
  rotulo: { type: String, required: true }, // nome acessível do grupo (aria-label do nav)
  itens: { type: Array, required: true }, // [{ frase, tema, info?, para, atual? }]
})
</script>

<template>
  <nav v-if="itens.length" class="escolha-tema" :aria-label="rotulo">
    <ul>
      <li v-for="it in itens" :key="it.para">
        <RouterLink :to="it.para" :aria-current="it.atual ? 'page' : undefined"
          ><strong>{{ it.frase }}</strong
          ><span>{{ it.info ? `${it.tema} · ${it.info}` : it.tema }}</span></RouterLink
        >
      </li>
    </ul>
  </nav>
</template>
