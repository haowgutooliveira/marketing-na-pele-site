// Prefixa caminhos de public/ com a base do site (GitHub Pages serve em /marketing-na-pele-site/).
export const comBase = (caminho) => `${import.meta.env.BASE_URL}${String(caminho).replace(/^\//, '')}`
