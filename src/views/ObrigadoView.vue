<script setup>
import BaseButton from '../components/base/BaseButton.vue'
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'
useSeo({
  titulo: 'Recebemos a sua aplicação | Marketing na Pele',
  descricao: 'Próximos passos do seu Raio-X.',
  caminho: '/obrigado',
  noindex: true,
})
</script>

<template>
  <section class="pagina leitura">
    <h1>Recebemos a sua aplicação</h1>
    <p class="lead">Veja o que acontece agora:</p>
    <ol class="lista-simples">
      <li>Confirmamos o recebimento pelo WhatsApp.</li>
      <li>Analisamos o seu perfil público em até {{ negocio.prazoRaioX }}.</li>
      <li>Você recebe o Raio-X e uma conversa curta para explicar os achados.</li>
    </ol>
    <p><BaseButton to="/blog" variante="secundario">Ler os artigos enquanto isso</BaseButton></p>
  </section>
</template>
