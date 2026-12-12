import LogoMarca from './LogoMarca.vue'

export default {
  title: 'Base/LogoMarca',
  component: LogoMarca,
  render: () => ({
    components: { LogoMarca },
    template: '<div style="padding: 24px; color: #141414"><LogoMarca /></div>',
  }),
}

export const SobreFundoClaro = {}
export const SobreFundoEscuro = {
  render: () => ({
    components: { LogoMarca },
    template: '<div style="padding: 24px; background: #141414; color: #f2efe8"><LogoMarca /></div>',
  }),
}
export const TamanhoMaior = {
  render: () => ({
    components: { LogoMarca },
    template: '<div style="padding: 24px; color: #141414; font-size: 2rem"><LogoMarca /></div>',
  }),
}
