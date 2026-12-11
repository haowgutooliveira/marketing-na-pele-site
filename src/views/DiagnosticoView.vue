<script setup>
import CtaButton from '../components/base/CtaButton.vue'
import BaseDetails from '../components/base/BaseDetails.vue'
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'
useSeo({ titulo: 'Diagnóstico de Território | Marketing na Pele', descricao: 'Auditoria dos perfis que já atraem o seu cliente ideal e um plano de posicionamento e conteúdo feito a partir dos dados.', caminho: '/diagnostico' })
</script>

<template>
  <section class="pagina leitura">
    <span class="eyebrow">Próximo passo depois do Raio-X</span>
    <h1>Diagnóstico de Território</h1>
    <p class="lead">O Raio-X mostra onde está o problema. O Diagnóstico mostra o caminho: auditamos os perfis do seu estilo que já atraem o cliente que você quer e entregamos um plano feito a partir dos dados.</p>
    <h2>O que você recebe</h2>
    <ul class="lista-simples">
      <li>Auditoria de 5 a 8 perfis de referência do seu estilo.</li>
      <li>Mapa do que o seu público-alvo já engajou.</li>
      <li>Plano de posicionamento e de conteúdo, por escrito.</li>
      <li>Conversa de devolutiva para explicar cada ponto.</li>
    </ul>
    <h2>Prazo</h2>
    <p>Entregamos em {{ negocio.prazoDiagnostico }} depois da confirmação. O valor é informado na devolutiva do Raio-X, e se você seguir para o projeto, o Diagnóstico entra como parte dele.</p>
    <h2>Para quem é</h2>
    <p>Para tatuadores, body piercers e estúdios com trabalho de qualidade e demanda, mas agenda irregular.</p>
    <p style="margin: 28px 0"><CtaButton texto="Começar pelo Raio-X gratuito" posicao="meio" /></p>
    <h2>Perguntas frequentes</h2>
    <BaseDetails titulo="Preciso fazer o Raio-X antes?"><p>Sim. É por ele que entendemos o seu caso e conversamos sobre o próximo passo.</p></BaseDetails>
    <BaseDetails titulo="Quanto custa?"><p>O valor é informado na devolutiva do Raio-X.</p></BaseDetails>
    <BaseDetails titulo="E se eu não fechar o projeto depois?"><p>O plano é seu. Você decide como e com quem executar.</p></BaseDetails>
  </section>
</template>
