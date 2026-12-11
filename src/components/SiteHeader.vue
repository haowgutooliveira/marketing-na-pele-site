<script setup>
import CtaButton from './base/CtaButton.vue'
import icone from '../assets/icone-marketing-na-pele.svg'
defineProps({ reduzido: Boolean })
</script>

<template>
  <header class="cab">
    <div class="container cab__in">
      <RouterLink to="/" class="marca" aria-label="Marketing na Pele, página inicial">
        <img :src="icone" alt="" width="26" height="38" />
        <span>Marketing na Pele</span>
      </RouterLink>
      <template v-if="!reduzido">
        <nav aria-label="Principal">
          <ul>
            <li><RouterLink to="/blog">Blog</RouterLink></li>
            <li><RouterLink to="/metodo">Método</RouterLink></li>
            <li><RouterLink to="/diagnostico">Diagnóstico</RouterLink></li>
            <li><RouterLink to="/sobre">Sobre</RouterLink></li>
          </ul>
        </nav>
        <CtaButton texto="Pedir Raio-X" posicao="topo" />
      </template>
    </div>
  </header>
</template>
