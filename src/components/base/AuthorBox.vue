<script setup>
import BaseImagem from './BaseImagem.vue'
import { FOTO_GUTO } from '../../data/fotos.js'
</script>

<template>
  <aside class="autor" aria-label="Sobre o autor">
    <BaseImagem :src="FOTO_GUTO.src" decorativa :largura="96" :altura="96" sizes="96px" />
    <div>
      <p class="autor__nome">Guto Oliveira</p>
      <p
        >Fundador da Marketing na Pele. Ajuda tatuadores, body piercers e estúdios a ter uma Agenda cheia e previsível
        com o cliente certo.</p
      >
      <RouterLink to="/sobre">Conhecer o Guto</RouterLink>
    </div>
  </aside>
</template>
