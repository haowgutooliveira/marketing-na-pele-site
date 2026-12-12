import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseAutocomplete from '../BaseAutocomplete.vue'

const OPCOES = [
  { id: 'a', texto: 'Santos - SP', secundario: 'Brasil' },
  { id: 'b', texto: 'Santo André - SP', secundario: 'Brasil' },
  { id: 'c', texto: 'Santa Maria - RS', secundario: 'Brasil' },
]

function montar(props = {}, attrs = {}) {
  return mount(BaseAutocomplete, {
    attachTo: document.body,
    props: { id: 'campo', modelValue: 'San', opcoes: OPCOES, ...props },
    attrs,
  })
}
async function abrir(w) {
  await w.find('input').trigger('focus')
  await w.find('input').trigger('input')
  return w
}

describe('BaseAutocomplete — combobox acessível (CK-01)', () => {
  it('o campo é um combobox ligado à lista por aria-controls', async () => {
    const w = await abrir(montar())
    const input = w.find('input')
    expect(input.attributes('role')).toBe('combobox')
    expect(input.attributes('aria-autocomplete')).toBe('list')
    expect(input.attributes('aria-expanded')).toBe('true')
    const lista = w.find('[role="listbox"]')
    expect(input.attributes('aria-controls')).toBe(lista.attributes('id'))
  })
  it('cada sugestão é um option com texto principal e secundário', async () => {
    const w = await abrir(montar())
    const ops = w.findAll('[role="option"]')
    expect(ops).toHaveLength(3)
    expect(ops[0].text()).toContain('Santos - SP')
    expect(ops[0].text()).toContain('Brasil')
  })
  it('fechado quando não há o que mostrar', async () => {
    const w = await abrir(montar({ opcoes: [] }))
    expect(w.find('input').attributes('aria-expanded')).toBe('false')
    expect(w.find('[role="listbox"]').exists()).toBe(false)
  })
  it('repassa atributos ao input, não à raiz (aria-invalid, maxlength)', () => {
    const w = montar({}, { 'aria-invalid': 'true', maxlength: '120' })
    expect(w.find('input').attributes('aria-invalid')).toBe('true')
    expect(w.find('input').attributes('maxlength')).toBe('120')
    expect(w.element.getAttribute('aria-invalid')).toBeNull()
  })
  it('digitar emite update:modelValue', async () => {
    const w = montar()
    await w.find('input').setValue('Sant')
    expect(w.emitted('update:modelValue').at(-1)).toEqual(['Sant'])
  })
})

describe('BaseAutocomplete — teclado (CK-02)', () => {
  it('setas movem a opção ativa (aria-activedescendant) com volta ao início/fim', async () => {
    const w = await abrir(montar())
    const input = w.find('input')
    await input.trigger('keydown', { key: 'ArrowDown' })
    const ops = w.findAll('[role="option"]')
    expect(input.attributes('aria-activedescendant')).toBe(ops[0].attributes('id'))
    expect(ops[0].attributes('aria-selected')).toBe('true')
    await input.trigger('keydown', { key: 'ArrowDown' })
    expect(input.attributes('aria-activedescendant')).toBe(ops[1].attributes('id'))
    await input.trigger('keydown', { key: 'ArrowUp' })
    await input.trigger('keydown', { key: 'ArrowUp' })
    expect(input.attributes('aria-activedescendant')).toBe(ops[2].attributes('id'))
  })
  it('Enter escolhe a opção ativa e fecha a lista', async () => {
    const w = await abrir(montar())
    const input = w.find('input')
    await input.trigger('keydown', { key: 'ArrowDown' })
    await input.trigger('keydown', { key: 'ArrowDown' })
    await input.trigger('keydown', { key: 'Enter' })
    expect(w.emitted('selecionar')[0][0]).toEqual(OPCOES[1])
    expect(input.attributes('aria-expanded')).toBe('false')
  })
  it('Enter sem opção ativa não escolhe nada (e não envia o formulário)', async () => {
    const w = await abrir(montar())
    const ev = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true, bubbles: true })
    w.find('input').element.dispatchEvent(ev)
    expect(w.emitted('selecionar')).toBeUndefined()
    expect(ev.defaultPrevented).toBe(true)
  })
  it('Esc fecha a lista sem escolher', async () => {
    const w = await abrir(montar())
    await w.find('input').trigger('keydown', { key: 'Escape' })
    expect(w.find('input').attributes('aria-expanded')).toBe('false')
    expect(w.emitted('selecionar')).toBeUndefined()
  })
  it('Tab fecha a lista sem escolher', async () => {
    const w = await abrir(montar())
    await w.find('input').trigger('keydown', { key: 'ArrowDown' })
    await w.find('input').trigger('keydown', { key: 'Tab' })
    expect(w.find('input').attributes('aria-expanded')).toBe('false')
    expect(w.emitted('selecionar')).toBeUndefined()
  })
  it('voltar a digitar reabre a lista', async () => {
    const w = await abrir(montar())
    await w.find('input').trigger('keydown', { key: 'Escape' })
    await w.find('input').setValue('Sant')
    expect(w.find('input').attributes('aria-expanded')).toBe('true')
  })
})

describe('BaseAutocomplete — mouse e toque (CK-03)', () => {
  it('clicar numa opção emite selecionar com a opção', async () => {
    const w = await abrir(montar())
    await w.findAll('[role="option"]')[2].trigger('click')
    expect(w.emitted('selecionar')[0][0]).toEqual(OPCOES[2])
  })
  it('mousedown na opção não tira o foco do campo antes do clique', async () => {
    const w = await abrir(montar())
    const ev = new MouseEvent('mousedown', { cancelable: true, bubbles: true })
    w.findAll('[role="option"]')[0].element.dispatchEvent(ev)
    expect(ev.defaultPrevented).toBe(true)
  })
  it('perder o foco fecha a lista', async () => {
    const w = await abrir(montar())
    await w.find('input').trigger('blur')
    expect(w.find('input').attributes('aria-expanded')).toBe('false')
  })
})

describe('BaseAutocomplete — estados (CK-04)', () => {
  it('carregando mostra "Buscando..." em role=status', async () => {
    const w = await abrir(montar({ opcoes: [], carregando: true }))
    const s = w.find('[data-teste="estado"]')
    expect(s.text()).toBe('Buscando...')
    expect(s.attributes('role')).toBe('status')
  })
  it('sem resultados mostra a mensagem configurável', async () => {
    const w = await abrir(
      montar({ opcoes: [], semResultados: true, mensagemSemResultados: 'Nenhuma cidade encontrada' }),
    )
    expect(w.find('[data-teste="estado"]').text()).toBe('Nenhuma cidade encontrada')
  })
  it('erro mostra a mensagem recebida', async () => {
    const w = await abrir(montar({ opcoes: [], erro: 'Busca indisponível' }))
    expect(w.find('[data-teste="estado"]').text()).toBe('Busca indisponível')
  })
  it('o contador de resultados é anunciado por aria-live', async () => {
    const w = await abrir(montar())
    const live = w.find('[aria-live="polite"]')
    expect(live.text()).toBe('3 resultados')
    await w.setProps({ opcoes: [OPCOES[0]] })
    expect(w.find('[aria-live="polite"]').text()).toBe('1 resultado')
  })
  it('sem opções o contador fica vazio', async () => {
    const w = await abrir(montar({ opcoes: [] }))
    expect(w.find('[aria-live="polite"]').text()).toBe('')
  })
})

describe('BaseAutocomplete — limpar e selo (CK-05)', () => {
  it('× só aparece com valor; clicar emite limpar e devolve o foco ao campo', async () => {
    const vazio = montar({ modelValue: '' })
    expect(vazio.find('[data-teste="limpar"]').exists()).toBe(false)
    const w = montar()
    const btn = w.find('[data-teste="limpar"]')
    expect(btn.attributes('aria-label')).toBe('Limpar')
    expect(btn.attributes('type')).toBe('button')
    await btn.trigger('click')
    expect(w.emitted('limpar')).toHaveLength(1)
    expect(document.activeElement).toBe(w.find('input').element)
  })
  it('selo aparece dentro da lista quando informado', async () => {
    const w = await abrir(montar({ selo: 'Powered by Google' }))
    expect(w.find('[data-teste="selo"]').text()).toBe('Powered by Google')
    expect(w.find('[role="listbox"]').element.contains(w.find('[data-teste="selo"]').element)).toBe(false)
  })
  it('sem selo, nada é renderizado', async () => {
    const w = await abrir(montar())
    expect(w.find('[data-teste="selo"]').exists()).toBe(false)
  })
})

describe('BaseAutocomplete — documentação do kit (CK-06)', () => {
  it('está na tabela do ComoUsar.mdx, tem story e estilos', async () => {
    const { readFileSync, existsSync } = await import('node:fs')
    expect(readFileSync('src/components/base/ComoUsar.mdx', 'utf8')).toContain('`BaseAutocomplete`')
    expect(existsSync('src/components/base/BaseAutocomplete.stories.js')).toBe(true)
    const css = readFileSync('src/assets/main.css', 'utf8')
    for (const c of ['.autocomplete__painel', '.autocomplete__opcao--ativa', '.autocomplete__limpar'])
      expect(css).toContain(c)
  })
})
