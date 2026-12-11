import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DIR_PAGINAS, pluginPaginas, validarPaginas } from '../scripts/paginas.js'
import { ErroPagina } from '../src/lib/paginas.js'

const sobre = () => ({
  seo: { titulo: 'Sobre | Marketing na Pele', descricao: 'Quem somos.', caminho: '/sobre' },
  components: [
    {
      component: 'ModuloStage',
      data: { titulo: 'Sobre', nivel: 1, imagem: { src: '/fotos/06.jpg', alt: 'Braço tatuado' } },
    },
    { component: 'BannerCta', data: { titulo: 'Bora?', foto: '/fotos/06.jpg' } },
  ],
})

let dir
const escrever = (nome, conteudo) =>
  writeFileSync(join(dir, nome), typeof conteudo === 'string' ? conteudo : JSON.stringify(conteudo))

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'mnp-paginas-'))
})
afterEach(() => rmSync(dir, { recursive: true, force: true }))

describe('scripts/paginas — validarPaginas (CF-12)', () => {
  it('valida todos os *.json da pasta, em ordem de nome, com o nome do arquivo', () => {
    escrever('sobre.json', sobre())
    escrever('metodo.json', { ...sobre(), seo: { ...sobre().seo, caminho: '/metodo' } })
    escrever('LEIA.md', '# não é página')
    const paginas = validarPaginas({ dir })
    expect(paginas.map((p) => p.arquivo)).toEqual(['metodo.json', 'sobre.json'])
    expect(paginas[1].modulos.map((m) => m.componente)).toEqual(['ModuloStage', 'BannerCta'])
  })
  it('pasta inexistente não é erro (ainda não há páginas migradas)', () => {
    expect(validarPaginas({ dir: join(dir, 'nao-existe') })).toEqual([])
  })
  it('JSON com erro de conteúdo acusa arquivo, índice e campo', () => {
    const json = sobre()
    delete json.components[0].data.titulo
    escrever('sobre.json', json)
    expect(() => validarPaginas({ dir })).toThrow(ErroPagina)
    expect(() => validarPaginas({ dir })).toThrow('sobre.json › components[0] › titulo ausente')
  })
  it('JSON com sintaxe quebrada acusa o arquivo', () => {
    escrever('home.json', '{ "seo": { ,, }')
    expect(() => validarPaginas({ dir })).toThrow(/^home\.json › JSON inválido/)
  })
  it('foto que não existe em public/ acusa arquivo, índice e caminho do campo (CI-03)', () => {
    const json = sobre()
    json.components[0].data.imagem.src = '/fotos/nao-existe.jpg'
    escrever('sobre.json', json)
    expect(() => validarPaginas({ dir })).toThrow(
      'sobre.json › components[0] › imagem.src: /fotos/nao-existe.jpg não existe em public/',
    )
  })
  it('foto em campo de texto ou dentro de listas também é conferida', () => {
    const json = sobre()
    json.components[1].data.foto = '/fotos/sumiu.jpg'
    escrever('sobre.json', json)
    expect(() => validarPaginas({ dir })).toThrow('sobre.json › components[1] › foto: /fotos/sumiu.jpg não existe')
    const lista = sobre()
    lista.components.push({ component: 'PassosNumerados', data: { itens: [{ titulo: 'a', foto: '/fotos/x.jpg' }] } })
    escrever('sobre.json', lista)
    expect(() => validarPaginas({ dir })).toThrow('sobre.json › components[2] › itens[0].foto: /fotos/x.jpg não existe')
  })
  it('as páginas reais de src/content/paginas passam', () => {
    expect(() => validarPaginas({ dir: DIR_PAGINAS })).not.toThrow()
  })
})

describe('scripts/paginas — plugin do Vite (CF-12)', () => {
  const contexto = () => ({
    info: vi.fn(),
    error: vi.fn((m) => {
      throw new Error(m)
    }),
  })

  it('valida no início do dev e do build (buildStart) e falha com JSON inválido', () => {
    const json = sobre()
    json.components[1] = { component: 'ModuloX' }
    escrever('sobre.json', json)
    const ctx = contexto()
    expect(() => pluginPaginas({ dir }).buildStart.call(ctx)).toThrow(
      'sobre.json › components[1] › "ModuloX" não existe',
    )
    expect(ctx.error).toHaveBeenCalledOnce()
  })
  it('passa e informa quantas páginas validou com JSON válido', () => {
    escrever('sobre.json', sobre())
    const ctx = contexto()
    pluginPaginas({ dir }).buildStart.call(ctx)
    expect(ctx.error).not.toHaveBeenCalled()
    expect(ctx.info).toHaveBeenCalledWith('[paginas] 1 página válida')
  })
  it('no dev, ao salvar um JSON de página inválido, mostra o erro no overlay', () => {
    const json = sobre()
    json.seo = undefined
    escrever('sobre.json', json)
    const server = { ws: { send: vi.fn() }, config: { logger: { error: vi.fn() } } }
    pluginPaginas({ dir }).handleHotUpdate({ file: join(dir, 'sobre.json'), server })
    expect(server.ws.send).toHaveBeenCalledWith({
      type: 'error',
      err: expect.objectContaining({ message: 'sobre.json › seo ausente' }),
    })
    expect(server.config.logger.error).toHaveBeenCalled()
  })
  it('no dev, arquivo fora da pasta de páginas é ignorado', () => {
    escrever('sobre.json', '{ quebrado')
    const server = { ws: { send: vi.fn() }, config: { logger: { error: vi.fn() } } }
    pluginPaginas({ dir }).handleHotUpdate({ file: '/outro/lugar/main.css', server })
    expect(server.ws.send).not.toHaveBeenCalled()
  })
  it('está registrado no vite.config.js para dev e build', async () => {
    const { default: config } = await import('../vite.config.js')
    for (const command of ['serve', 'build']) {
      const nomes = config({ command }).plugins.map((p) => p.name)
      expect(nomes, command).toContain('mnp-paginas')
    }
  })
})

describe('scripts/paginas — pasta de fixtures aninhada', () => {
  it('subpastas (mesmo com nome .json) não são lidas como páginas', () => {
    mkdirSync(join(dir, 'rascunhos.json'))
    writeFileSync(join(dir, 'rascunhos.json', 'x.json'), '{ quebrado')
    escrever('sobre.json', sobre())
    expect(validarPaginas({ dir }).length).toBe(1)
  })
})
