<script setup>
import { reactive, ref, nextTick } from 'vue'
import { validar, TIPOS, DORES } from '../lib/raioxForm.js'
import { urlEnvio } from '../lib/whatsapp.js'
import { negocio } from '../data/negocio.js'
import { track } from '../lib/tracking.js'
import BaseButton from './base/BaseButton.vue'

const props = defineProps({
  origem: { type: String, default: '' },
  numero: { type: String, default: negocio.whatsapp },
})

const campos = ['nome', 'insta', 'tipo', 'estilo', 'cidade', 'dor', 'telefone', 'consentimento']
const f = reactive({ nome: '', insta: '', tipo: '', estilo: '', cidade: '', dor: '', telefone: '', consentimento: false })
const erros = ref({})
const envio = ref(null)
const aviso = ref('')
let iniciou = false

function aoEditar() {
  if (iniciou) return
  iniciou = true
  track('iniciar_raio_x', { origem: props.origem })
}

async function enviar() {
  if (envio.value) return // CI-12: envio duplo
  const r = validar(f)
  erros.value = r.erros
  if (!r.ok) {
    await nextTick()
    const primeiro = campos.find((c) => r.erros[c])
    document.getElementById(`rx-${primeiro}`)?.focus()
    return
  }
  envio.value = urlEnvio(r.dados, { numero: props.numero, origem: props.origem })
  track('enviar_raio_x', { origem: props.origem })
}

async function copiar() {
  try {
    await navigator.clipboard.writeText(envio.value.mensagem)
    aviso.value = 'Mensagem copiada. Agora cole no direct.'
  } catch {
    aviso.value = 'Não foi possível copiar automaticamente. Selecione o texto acima e copie manualmente.'
  }
}

const descreve = (c) => (erros.value[c] ? `erro-${c}` : undefined)
</script>

<template>
  <div class="raiox">
    <form v-show="!envio" novalidate class="form" @submit.prevent="enviar" @input="aoEditar" @change="aoEditar">
      <div class="form__linha">
        <div class="campo">
          <label for="rx-nome">Seu nome</label>
          <input id="rx-nome" v-model="f.nome" autocomplete="name" :aria-invalid="erros.nome ? 'true' : undefined" :aria-describedby="descreve('nome')" />
          <p v-if="erros.nome" id="erro-nome" class="erro">{{ erros.nome }}</p>
        </div>
        <div class="campo">
          <label for="rx-insta">Seu @ no Instagram</label>
          <input id="rx-insta" v-model="f.insta" placeholder="@seuperfil" autocapitalize="none" :aria-invalid="erros.insta ? 'true' : undefined" :aria-describedby="descreve('insta')" />
          <p v-if="erros.insta" id="erro-insta" class="erro">{{ erros.insta }}</p>
        </div>
      </div>
      <div class="form__linha">
        <div class="campo">
          <label for="rx-tipo">Você é</label>
          <select id="rx-tipo" v-model="f.tipo" :aria-invalid="erros.tipo ? 'true' : undefined" :aria-describedby="descreve('tipo')">
            <option value="">Selecione</option>
            <option v-for="t in TIPOS" :key="t">{{ t }}</option>
          </select>
          <p v-if="erros.tipo" id="erro-tipo" class="erro">{{ erros.tipo }}</p>
        </div>
        <div class="campo">
          <label for="rx-estilo">Seu estilo principal</label>
          <input id="rx-estilo" v-model="f.estilo" placeholder="fineline, realismo, blackwork..." :aria-invalid="erros.estilo ? 'true' : undefined" :aria-describedby="descreve('estilo')" />
          <p v-if="erros.estilo" id="erro-estilo" class="erro">{{ erros.estilo }}</p>
        </div>
      </div>
      <div class="form__linha">
        <div class="campo">
          <label for="rx-cidade">Cidade e estado</label>
          <input id="rx-cidade" v-model="f.cidade" autocomplete="address-level2" :aria-invalid="erros.cidade ? 'true' : undefined" :aria-describedby="descreve('cidade')" />
          <p v-if="erros.cidade" id="erro-cidade" class="erro">{{ erros.cidade }}</p>
        </div>
        <div class="campo">
          <label for="rx-dor">O que mais incomoda hoje</label>
          <select id="rx-dor" v-model="f.dor" :aria-invalid="erros.dor ? 'true' : undefined" :aria-describedby="descreve('dor')">
            <option value="">Selecione</option>
            <option v-for="d in DORES" :key="d">{{ d }}</option>
          </select>
          <p v-if="erros.dor" id="erro-dor" class="erro">{{ erros.dor }}</p>
        </div>
      </div>
      <div class="campo">
        <label for="rx-telefone">WhatsApp (com DDD)</label>
        <input id="rx-telefone" v-model="f.telefone" type="tel" inputmode="tel" autocomplete="tel" :aria-invalid="erros.telefone ? 'true' : undefined" :aria-describedby="descreve('telefone') || 'dica-telefone'" />
        <p id="dica-telefone" class="dica">Usamos só para enviar o seu Raio-X.</p>
        <p v-if="erros.telefone" id="erro-telefone" class="erro">{{ erros.telefone }}</p>
      </div>
      <div class="campo campo--check">
        <input id="rx-consentimento" v-model="f.consentimento" type="checkbox" :aria-invalid="erros.consentimento ? 'true' : undefined" :aria-describedby="descreve('consentimento')" />
        <label for="rx-consentimento">Concordo em compartilhar esses dados com a Marketing na Pele para receber o Raio-X e para contato sobre ele. Posso pedir a exclusão a qualquer momento. <RouterLink to="/privacidade">Privacidade</RouterLink></label>
      </div>
      <p v-if="erros.consentimento" id="erro-consentimento" class="erro">{{ erros.consentimento }}</p>
      <BaseButton type="submit">Quero meu Raio-X</BaseButton>
    </form>

    <section v-if="envio" class="sucesso" data-teste="sucesso" aria-labelledby="titulo-sucesso">
      <h2 id="titulo-sucesso">Quase lá. Falta só enviar a sua aplicação.</h2>
      <ol>
        <li>Envie a mensagem abaixo para o Guto.</li>
        <li>Analisamos o seu perfil público em até {{ negocio.prazoRaioX }}.</li>
        <li>Você recebe o Raio-X e uma conversa curta para explicar os achados.</li>
      </ol>
      <template v-if="envio.tipo === 'whatsapp'">
        <BaseButton :href="envio.url" target="_blank" rel="noopener">Enviar pelo WhatsApp</BaseButton>
      </template>
      <template v-else>
        <pre class="mensagem" data-teste="mensagem">{{ envio.mensagem }}</pre>
        <div class="sucesso__acoes">
          <BaseButton data-teste="copiar" @click="copiar">Copiar mensagem</BaseButton>
          <BaseButton variante="secundario" :href="envio.url" target="_blank" rel="noopener">Abrir direct do {{ negocio.instagramHandle }}</BaseButton>
        </div>
        <p v-if="aviso" role="status" class="dica">{{ aviso }}</p>
      </template>
    </section>
  </div>
</template>
