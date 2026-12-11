// Validadores de props compartilhados pelos módulos genéricos (ModuloStage, ModuloTexto*, ModuloImagem).

// Texto com conteúdo de verdade (não vazio nem só espaços).
export const textoPreenchido = (v) => typeof v === 'string' && v.trim().length > 0

// Imagem de módulo: { src, alt } com alt preenchido, ou { src, decorativa: true }.
export const imagemValida = (v) => !!v && textoPreenchido(v.src) && (v.decorativa === true || textoPreenchido(v.alt))
