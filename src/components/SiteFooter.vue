<script setup>
import { artigos } from '../content/index.js'
import { pilaresComArtigos } from '../data/pilares.js'
import { negocio } from '../data/negocio.js'
import icone from '../assets/icone-marketing-na-pele.svg'
const pilares = pilaresComArtigos(artigos)
</script>

<template>
  <footer class="rodape">
    <div class="container rodape__grid">
      <div>
        <div class="rodape__logo" aria-hidden="true">
          <img :src="icone" alt="" width="26" height="38" />
          <span>Marketing na Pele</span>
        </div>
        <h2>Marketing na Pele</h2>
        <p>Marketing de performance Para tatuadores, body piercers e estúdios de tatuagem.</p>
      </div>
      <nav aria-label="Temas do blog">
        <h2>Blog</h2>
        <ul>
          <li v-for="p in pilares" :key="p.slug"
            ><RouterLink :to="`/blog/pilar/${p.slug}`">{{ p.nome }}</RouterLink></li
          >
        </ul>
      </nav>
      <nav aria-label="Rodapé">
        <h2>Site</h2>
        <ul>
          <li><RouterLink to="/raio-x">Raio-X gratuito</RouterLink></li>
          <li
            ><a :href="negocio.instagram" rel="noopener">{{ negocio.instagramHandle }} no Instagram</a></li
          >
          <li><RouterLink to="/privacidade">Privacidade</RouterLink></li>
        </ul>
      </nav>
    </div>
    <p class="container rodape__marca" aria-hidden="true">Marketing na Pele</p>
  </footer>
</template>
