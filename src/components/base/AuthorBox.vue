<script setup>
import { comBase } from '../../lib/base.js'
import { FOTO_GUTO } from '../../data/fotos.js'
</script>

<template>
  <aside class="autor" aria-label="Sobre o autor">
    <img :src="comBase(FOTO_GUTO.src)" alt="" width="96" height="96" loading="lazy" decoding="async" />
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
