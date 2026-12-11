<script setup>
import { useSeo } from '../composables/useSeo.js'
useSeo({
  titulo: 'Página não encontrada | Marketing na Pele',
  descricao: 'A página que você procura não existe.',
  caminho: '/404',
  noindex: true,
})
</script>

<template>
  <section class="pagina leitura">
    <h1>Página não encontrada</h1>
    <p class="lead">O endereço pode ter mudado ou nunca existiu. Estes caminhos ajudam:</p>
    <ul class="lista-simples">
      <li><RouterLink to="/">Voltar para a página inicial</RouterLink></li>
      <li><RouterLink to="/blog">Ler os artigos do blog</RouterLink></li>
      <li><RouterLink to="/raio-x">Pedir o Raio-X gratuito do seu Instagram</RouterLink></li>
    </ul>
  </section>
</template>
