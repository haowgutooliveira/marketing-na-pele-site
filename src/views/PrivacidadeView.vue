<script setup>
import { negocio } from '../data/negocio.js'
import { useSeo } from '../composables/useSeo.js'
useSeo({
  titulo: 'Privacidade | Marketing na Pele',
  descricao: 'Como a Marketing na Pele trata os dados enviados no formulário do Raio-X.',
  caminho: '/privacidade',
})
</script>

<template>
  <section class="pagina leitura">
    <h1>Privacidade</h1>
    <h2>Quais dados coletamos</h2>
    <p
      >No formulário do Raio-X: nome, @ do Instagram, tipo de atuação, estilo, cidade, perfis de referência, faixa de
      faturamento mensal, principal incômodo e telefone de WhatsApp.</p
    >
    <h2>Como usamos</h2>
    <p
      >Só para analisar o seu perfil público, enviar o Raio-X e conversar sobre ele. O site não guarda esses dados: a
      mensagem é montada no seu aparelho e enviada por você pelo WhatsApp ({{ negocio.instagramHandle }} no Instagram,
      se preferir).</p
    >
    <h2>Medição do site</h2>
    <p
      >Usamos ferramentas de medição só se você aceitar no aviso do site. Recusar não muda nada na sua navegação. A
      faixa de faturamento que você escolher só é enviada a essas ferramentas se você aceitar o aviso do site.</p
    >
    <h2>Fontes de letra</h2>
    <p
      >As fontes do site são carregadas do Google Fonts. Ao abrir uma página, o seu navegador se conecta aos servidores
      do Google e eles recebem o seu endereço IP, como em qualquer pedido de arquivo na internet. Não usamos essa
      conexão para identificar você.</p
    >
    <h2>Exclusão</h2>
    <p>Você pode pedir a exclusão dos seus dados a qualquer momento, pelo mesmo WhatsApp em que enviou a aplicação.</p>
  </section>
</template>
