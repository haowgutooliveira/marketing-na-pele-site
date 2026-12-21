import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import RaioXForm from '../../src/components/RaioXForm.vue'
import { TIPOS, DORES, FATURAMENTOS } from '../../src/lib/raioxForm.js'

const RouterLink = { props: ['to'], template: '<a :href="to"><slot /></a>' }
const montar = (props = {}) =>
  mount(RaioXForm, {
    props: { numero: '5511999999999', ...props },
    global: { stubs: { RouterLink } },
    attachTo: document.body,
  })

async function addRef(w, valor, tecla = 'Enter') {
  const i = w.find('#rx-referencias')
  await i.setValue(valor)
  await i.trigger('keydown', { key: tecla })
}

async function preencher(w, extra = {}) {
  const { refs = ['ref.um', 'ref.dois', 'ref.tres'], ...resto } = extra
  for (const r of refs) await addRef(w, r)
  extra = resto
  const v = {
    nome: 'Ana Souza',
    insta: 'ana.tattoo',
    tipo: TIPOS[0],
    estilo: 'fineline',
    cidade: 'São Paulo/SP',
    dor: DORES[0],
    faturamento: FATURAMENTOS[1],
    telefone: '(11) 99999-8888',
    ...extra,
  }
  for (const [k, val] of Object.entries(v)) await w.find(`#rx-${k}`).setValue(val)
  await w.find('#rx-consentimento').setValue(extra.consentimento ?? true)
}

beforeEach(() => {
  window.dataLayer = []
  localStorage.clear()
  document.body.innerHTML = ''
})

describe('RaioXForm: caminho feliz (CF-08)', () => {
  it('o botão de enviar continua "Quero meu Raio-X" (decisão do Raio-X do Posicionamento)', () => {
    expect(montar().find('button[type="submit"]').text()).toBe('Quero meu Raio-X')
  })
  it('todo campo tem rótulo associado', () => {
    const w = montar()
    for (const c of ['nome', 'insta', 'tipo', 'estilo', 'cidade', 'faturamento', 'dor', 'telefone']) {
      expect(w.find(`label[for="rx-${c}"]`).exists()).toBe(true)
      expect(w.find(`#rx-${c}`).exists()).toBe(true)
    }
  })
  it('envio válido mostra os 3 passos, o prazo e o botão do WhatsApp', async () => {
    const w = montar()
    await preencher(w)
    await w.find('form').trigger('submit')
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(true)
    expect(w.findAll('[data-teste="sucesso"] ol li')).toHaveLength(3)
    expect(w.text()).toContain('5 dias úteis')
    expect(w.find('[data-teste="sucesso"] ol li:first-child').text()).toBe('Envie a mensagem abaixo para a gente.')
    expect(w.find('[data-teste="sucesso"]').text()).not.toContain('Guto')
    expect(w.find('[data-teste="sucesso"] ol li:last-child').text()).toBe(
      'Você recebe os 3 achados e marcamos uma conversa de 20 minutos.',
    )
    const link = w.find('a[href^="https://wa.me/5511999999999?text="]')
    expect(link.exists()).toBe(true)
    expect(decodeURIComponent(link.attributes('href'))).toContain('@ana.tattoo')
  })
  it('registra enviar_raio_x no dataLayer', async () => {
    localStorage.setItem('mnp_consent', 'aceito')
    const w = montar({ origem: 'agenda-cheia-tatuador' })
    await preencher(w)
    await w.find('form').trigger('submit')
    expect(window.dataLayer).toContainEqual({
      event: 'enviar_raio_x',
      origem: 'agenda-cheia-tatuador',
      faturamento: FATURAMENTOS[1],
    })
  })
  it('iniciar_raio_x dispara uma vez, no primeiro campo editado', async () => {
    const w = montar()
    await w.find('#rx-nome').setValue('A')
    await w.find('#rx-nome').setValue('An')
    expect(window.dataLayer.filter((e) => e.event === 'iniciar_raio_x')).toHaveLength(1)
  })
  it('a origem do artigo vai na mensagem', async () => {
    const w = montar({ origem: 'agenda-cheia-tatuador' })
    await preencher(w)
    await w.find('form').trigger('submit')
    expect(decodeURIComponent(w.find('a[href^="https://wa.me"]').attributes('href'))).toContain('agenda-cheia-tatuador')
  })
})

describe('RaioXForm: caminhos infelizes (CI-01 a CI-06, CI-12)', () => {
  it('CI-01: vazio mostra erro por campo, marca aria-invalid e foca o primeiro', async () => {
    const w = montar()
    await w.find('form').trigger('submit')
    await w.vm.$nextTick()
    expect(w.find('#erro-nome').text()).toMatch(/nome/i)
    expect(w.find('#rx-nome').attributes('aria-invalid')).toBe('true')
    expect(w.find('#rx-nome').attributes('aria-describedby')).toContain('erro-nome')
    expect(document.activeElement.id).toBe('rx-nome')
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
  })
  it('CI-02: link do Instagram vira @usuario e é aceito', async () => {
    const w = montar()
    await preencher(w, { insta: 'https://www.instagram.com/ana.tattoo/' })
    await w.find('form').trigger('submit')
    expect(decodeURIComponent(w.find('a[href^="https://wa.me"]').attributes('href'))).toContain('@ana.tattoo')
  })
  it('CI-03: telefone sem DDD bloqueia e explica', async () => {
    const w = montar()
    await preencher(w, { telefone: '99999-8888' })
    await w.find('form').trigger('submit')
    expect(w.find('#erro-telefone').text()).toMatch(/DDD/)
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
  })
  it('CI-04: sem consentimento bloqueia e explica', async () => {
    const w = montar()
    await preencher(w, { consentimento: false })
    await w.find('form').trigger('submit')
    expect(w.find('#erro-consentimento').exists()).toBe(true)
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
  })
  it('CI-05: sem número oferece copiar a mensagem e o direct do Instagram', async () => {
    const w = montar({ numero: '' })
    await preencher(w)
    await w.find('form').trigger('submit')
    expect(w.find('a[href^="https://wa.me"]').exists()).toBe(false)
    expect(w.find('a[href="https://ig.me/m/mktnapele"]').exists()).toBe(true)
    expect(w.text()).toContain('Copiar mensagem')
    expect(w.find('[data-teste="mensagem"]').text()).toContain('Ana Souza')
  })
  it('CI-06: clipboard indisponível pede para copiar manualmente', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockRejectedValue(new Error('x')) },
      configurable: true,
    })
    const w = montar({ numero: '' })
    await preencher(w)
    await w.find('form').trigger('submit')
    await w.find('[data-teste="copiar"]').trigger('click')
    await new Promise((r) => setTimeout(r))
    expect(w.text()).toMatch(/copie manualmente/i)
  })
  it('copiar com sucesso confirma', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockResolvedValue() },
      configurable: true,
    })
    const w = montar({ numero: '' })
    await preencher(w)
    await w.find('form').trigger('submit')
    await w.find('[data-teste="copiar"]').trigger('click')
    await new Promise((r) => setTimeout(r))
    expect(w.text()).toContain('Mensagem copiada')
  })
  it('CI-12: envio duplo gera um só resultado e um só evento', async () => {
    const w = montar()
    await preencher(w)
    await w.find('form').trigger('submit')
    await w.find('form').trigger('submit')
    expect(w.findAll('[data-teste="sucesso"]')).toHaveLength(1)
    expect(window.dataLayer.filter((e) => e.event === 'enviar_raio_x')).toHaveLength(1)
  })
})

describe('RaioXForm: perfis de referência', () => {
  it('tem rótulo, dica de 3 a 8 e contador', () => {
    const w = montar()
    expect(w.find('label[for="rx-referencias"]').exists()).toBe(true)
    expect(w.text()).toMatch(/3 a 8/)
    expect(w.find('[data-teste="contador"]').text()).toContain('0 de 8')
  })
  it('F2c: o rótulo e a dica pedem os @ sem dizer o que fazemos com eles', () => {
    const w = montar()
    expect(w.find('label[for="rx-referencias"]').text()).toBe('Perfis do seu mercado (de 3 a 8)')
    expect(w.find('#dica-ref').text()).toBe(
      'Tatuadores ou estúdios que você acompanha. Digite o @ e aperte Enter, espaço, vírgula ou ponto e vírgula.',
    )
    const campo = w.find('#rx-referencias').element.closest('.campo').textContent
    expect(campo).not.toMatch(/refer[êe]ncia|analis|atendem bem|atrair/i)
  })
  it('Enter vira uma <div> com o @ e limpa o campo', async () => {
    const w = montar()
    await addRef(w, 'ref.um')
    const chips = w.findAll('div[data-teste="chip"]')
    expect(chips).toHaveLength(1)
    expect(chips[0].text()).toContain('@ref.um')
    expect(w.find('#rx-referencias').element.value).toBe('')
    expect(w.find('[data-teste="contador"]').text()).toContain('1 de 8')
  })
  it('vírgula e o botão Adicionar também adicionam', async () => {
    const w = montar()
    await addRef(w, 'a', ',')
    await w.find('#rx-referencias').setValue('b')
    await w.find('[data-teste="adicionar-ref"]').trigger('click')
    expect(w.findAll('div[data-teste="chip"]')).toHaveLength(2)
  })
  it('colar vários @ separados por espaço ou vírgula adiciona todos', async () => {
    const w = montar()
    await w.find('#rx-referencias').setValue('@a, @b @c')
    await w.find('#rx-referencias').trigger('paste')
    await w.find('#rx-referencias').trigger('keydown', { key: 'Enter' })
    expect(w.findAll('div[data-teste="chip"]')).toHaveLength(3)
  })
  it('cada chip tem botão remover com nome acessível, e remove só aquele', async () => {
    const w = montar()
    await addRef(w, 'a')
    await addRef(w, 'b')
    const btn = w.findAll('div[data-teste="chip"] button')[0]
    expect(btn.attributes('aria-label')).toBe('Remover @a')
    await btn.trigger('click')
    const sobra = w.findAll('div[data-teste="chip"]')
    expect(sobra).toHaveLength(1)
    expect(sobra[0].text()).toContain('@b')
  })
  it('no máximo 8: o 9º é recusado com aviso e o campo é bloqueado ao chegar em 8', async () => {
    const w = montar()
    for (let i = 0; i < 8; i++) await addRef(w, `p${i}`)
    expect(w.findAll('div[data-teste="chip"]')).toHaveLength(8)
    expect(w.find('#rx-referencias').attributes('disabled')).toBeDefined()
    expect(w.find('[data-teste="status-ref"]').text()).toMatch(/limite de 8/i)
    await w.findAll('div[data-teste="chip"] button')[0].trigger('click')
    expect(w.find('#rx-referencias').attributes('disabled')).toBeUndefined()
  })
  it('repetido ou inválido mostra erro anunciado e não cria chip', async () => {
    const w = montar()
    await addRef(w, 'a')
    await addRef(w, 'a')
    expect(w.findAll('div[data-teste="chip"]')).toHaveLength(1)
    expect(w.find('#erro-referencias').text()).toMatch(/já/i)
    await addRef(w, 'inválido!!')
    expect(w.find('#erro-referencias').text()).toMatch(/válido/i)
    expect(w.find('#erro-referencias').attributes('role')).toBe('alert')
  })
  it('Backspace com o campo vazio remove o último chip', async () => {
    const w = montar()
    await addRef(w, 'a')
    await addRef(w, 'b')
    await w.find('#rx-referencias').trigger('keydown', { key: 'Backspace' })
    expect(w.findAll('div[data-teste="chip"]')).toHaveLength(1)
  })
  it('enviar com menos de 3 mostra erro, foca o campo e não envia', async () => {
    const w = montar()
    await preencher(w, { refs: ['a', 'b'] })
    await w.find('form').trigger('submit')
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
    expect(w.find('#erro-referencias').text()).toMatch(/3/)
    expect(w.find('#rx-referencias').attributes('aria-invalid')).toBe('true')
  })
  it('texto digitado e não confirmado conta ao enviar', async () => {
    const w = montar()
    await preencher(w, { refs: ['a', 'b'] })
    await w.find('#rx-referencias').setValue('c')
    await w.find('form').trigger('submit')
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(true)
  })
  it('a mensagem enviada leva os perfis', async () => {
    const w = montar()
    await preencher(w)
    await w.find('form').trigger('submit')
    expect(decodeURIComponent(w.find('a[href^="https://wa.me"]').attributes('href'))).toContain(
      'Perfis do meu mercado: @ref.um, @ref.dois, @ref.tres',
    )
  })
  it('Enter no campo não envia o formulário', async () => {
    const w = montar()
    await addRef(w, 'a')
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
  })
})

describe('RaioXForm: separadores criam o perfil (referencias-separadores)', () => {
  // simula quem digita: o valor muda e o evento input dispara (sem keydown, como no teclado do celular)
  const digitar = (w, valor) => w.find('#rx-referencias').setValue(valor)
  const chips = (w) => w.findAll('div[data-teste="chip"]').map((c) => c.find('span').text())

  it('CF-01: espaço após @perfil cria o chip e limpa o campo', async () => {
    const w = montar()
    await digitar(w, '@ana ')
    expect(chips(w)).toEqual(['@ana'])
    expect(w.find('#rx-referencias').element.value).toBe('')
  })
  it.each([
    ['@ana;', ';'],
    ['@ana,', ','],
  ])('CF-02: "%s" cria o chip', async (texto) => {
    const w = montar()
    await digitar(w, texto)
    expect(chips(w)).toEqual(['@ana'])
    expect(w.find('#rx-referencias').element.value).toBe('')
  })
  it('CF-03: vários perfis em sequência', async () => {
    const w = montar()
    await digitar(w, '@a ')
    await digitar(w, '@b;')
    await digitar(w, '@c,')
    expect(chips(w)).toEqual(['@a', '@b', '@c'])
  })
  it('CF-04: a dica cita os separadores', () => {
    const t = montar().find('#dica-ref').text()
    expect(t).toMatch(/espaço/)
    expect(t).toMatch(/vírgula/)
    expect(t).toMatch(/ponto e vírgula/)
  })
  it.each([' ', ';', ',', ' ; , '])('CI-01: só separadores ("%s") são ignorados em silêncio', async (texto) => {
    const w = montar()
    await digitar(w, texto)
    expect(chips(w)).toHaveLength(0)
    expect(w.find('#erro-referencias').exists()).toBe(false)
    expect(w.find('#rx-referencias').element.value).toBe('')
  })
  it('CI-02: perfil inválido mantém o texto e mostra o erro', async () => {
    const w = montar()
    await digitar(w, '@jo#ao ')
    expect(chips(w)).toHaveLength(0)
    expect(w.find('#rx-referencias').element.value).toContain('@jo#ao')
    expect(w.find('#erro-referencias').attributes('role')).toBe('alert')
    expect(w.find('#erro-referencias').text()).toMatch(/válido/i)
  })
  it('CI-03: duplicado e 9º perfil continuam com erro', async () => {
    const w = montar()
    await digitar(w, '@ana ')
    await digitar(w, '@ana ')
    expect(chips(w)).toEqual(['@ana'])
    expect(w.find('#erro-referencias').text()).toMatch(/já/i)
    await w.find('#rx-referencias').setValue('')
    for (let i = 0; i < 7; i++) await digitar(w, `@p${i} `)
    expect(chips(w)).toHaveLength(8)
    expect(w.find('#rx-referencias').attributes('disabled')).toBeDefined()
  })
  it('CI-04: digitar sem separador não cria chip; o erro some ao editar', async () => {
    const w = montar()
    await digitar(w, '@ana')
    expect(chips(w)).toHaveLength(0)
    await digitar(w, '@jo#ao ')
    expect(w.find('#erro-referencias').exists()).toBe(true)
    await digitar(w, '@joao')
    expect(w.find('#erro-referencias').exists()).toBe(false)
  })
})

describe('RaioXForm: faturamento mensal (CF-18, CF-19, CI-13)', () => {
  it('select com as 5 faixas e a opção inicial vazia', () => {
    const w = montar()
    const op = w.findAll('#rx-faturamento option').map((o) => o.text())
    expect(op).toEqual(['Selecione', ...FATURAMENTOS])
    expect(w.find('label[for="rx-faturamento"]').text()).toMatch(/faturamento/i)
  })
  it('sem escolher, bloqueia o envio, marca aria-invalid e explica', async () => {
    const w = montar()
    await preencher(w, { faturamento: '' })
    await w.find('form').trigger('submit')
    expect(w.find('[data-teste="sucesso"]').exists()).toBe(false)
    expect(w.find('#erro-faturamento').text()).toMatch(/faturamento/i)
    expect(w.find('#rx-faturamento').attributes('aria-invalid')).toBe('true')
    expect(w.find('#rx-faturamento').attributes('aria-describedby')).toBe('erro-faturamento')
  })
  it('a faixa vai na mensagem do WhatsApp', async () => {
    const w = montar()
    await preencher(w, { faturamento: FATURAMENTOS[4] })
    await w.find('form').trigger('submit')
    expect(decodeURIComponent(w.find('a[href^="https://wa.me"]').attributes('href'))).toContain(
      'Faturamento mensal: Acima de R$ 15.000',
    )
  })
  it('sem aceite, o evento de medição não leva a faixa de faturamento', async () => {
    localStorage.setItem('mnp_consent', 'recusado')
    const w = montar({ origem: 'x' })
    await preencher(w, { faturamento: FATURAMENTOS[0] })
    await w.find('form').trigger('submit')
    expect(window.dataLayer).toContainEqual({ event: 'enviar_raio_x', origem: 'x' })
    expect(JSON.stringify(window.dataLayer)).not.toContain(FATURAMENTOS[0])
  })
  it('o evento de medição leva a faixa escolhida (com aceite)', async () => {
    localStorage.setItem('mnp_consent', 'aceito')
    const w = montar()
    await preencher(w, { faturamento: FATURAMENTOS[0] })
    await w.find('form').trigger('submit')
    expect(window.dataLayer).toContainEqual({ event: 'enviar_raio_x', origem: '', faturamento: FATURAMENTOS[0] })
  })
})

describe('RaioXForm: máscara do WhatsApp', () => {
  const digitar = async (w, valor, extra = {}) => {
    const el = w.find('#rx-telefone')
    el.element.value = valor
    const pos = extra.cursor ?? valor.length
    el.element.setSelectionRange(pos, pos)
    await el.trigger('input', extra.inputType ? { inputType: extra.inputType } : {})
    return el.element
  }
  it('CF-05: aplica a máscara a cada tecla', async () => {
    const w = montar()
    const campo = w.find('#rx-telefone').element
    const passos = [
      ['1', '(1'],
      ['(11', '(11'],
      ['(11) 9', '(11) 9'],
      ['(11) 9 99999', '(11) 9 9999 9'],
      ['(11) 9 9999 99999', '(11) 9 9999 9999'],
    ]
    for (const [digitado, esperado] of passos) {
      await digitar(w, digitado)
      expect(campo.value).toBe(esperado)
    }
  })
  it('CF-06: colar +55 11 99999-8888 vira (11) 9 9999 8888', async () => {
    const w = montar()
    const campo = await digitar(w, '+55 11 99999-8888')
    expect(campo.value).toBe('(11) 9 9999 8888')
  })
  it('CF-07: apagar só o separador remove o dígito anterior, sem travar', async () => {
    const w = montar()
    await digitar(w, '(11) 9')
    const campo = await digitar(w, '(11)9', { cursor: 4, inputType: 'deleteContentBackward' })
    expect(campo.value).toBe('(19')
  })
  it('CF-08: editar no meio mantém o cursor no lugar', async () => {
    const w = montar()
    await digitar(w, '(11) 9 9999 9999')
    const campo = await digitar(w, '(11) 9 999 9999', { cursor: 10, inputType: 'deleteContentBackward' })
    expect(campo.value).toBe('(11) 9 9999 999')
    expect(campo.selectionStart).toBe(10)
  })
  it('CF-09: envia só dígitos mesmo com o campo mascarado', async () => {
    const w = montar()
    await preencher(w, { telefone: '11999998888' })
    expect(w.find('#rx-telefone').element.value).toBe('(11) 9 9999 8888')
    await w.find('form').trigger('submit')
    expect(decodeURIComponent(w.find('a[href^="https://wa.me"]').attributes('href'))).toContain('11999998888')
  })
  it('CF-10: placeholder e erro usam o novo exemplo', async () => {
    const w = montar()
    expect(w.find('#rx-telefone').attributes('placeholder')).toBe('(11) 9 9999 9999')
    await preencher(w, { telefone: '119999' })
    await w.find('form').trigger('submit')
    expect(w.find('#erro-telefone').text()).toContain('(11) 9 9999 9999')
    expect(document.activeElement.id).toBe('rx-telefone')
  })
  it('CI-03: letras são ignoradas', async () => {
    const w = montar()
    const campo = await digitar(w, 'abc')
    expect(campo.value).toBe('')
  })
  it('CI-04: mantém inputmode, autocomplete e descrição acessível', () => {
    const w = montar()
    const c = w.find('#rx-telefone')
    expect(c.attributes('inputmode')).toBe('tel')
    expect(c.attributes('autocomplete')).toBe('tel')
    expect(c.attributes('aria-describedby')).toBe('dica-telefone')
  })
})
