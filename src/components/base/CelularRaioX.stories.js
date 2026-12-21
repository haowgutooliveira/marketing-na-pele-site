import CelularRaioX from './CelularRaioX.vue'

const FOTOS = ['06', '36', '22', '32', '39', '41', '01', '40', '28'].map((n) => `/fotos/${n}.jpg`)

export default {
  title: 'Kit/CelularRaioX',
  component: CelularRaioX,
  render: (args) => ({
    components: { CelularRaioX },
    setup: () => ({ args }),
    template: '<div style="background: #141414; padding: 48px 64px"><CelularRaioX v-bind="args" /></div>',
  }),
}

export const Padrao = {
  args: { fotos: FOTOS, avatar: '/fotos/17.jpg', legenda: 'O seu perfil, do jeito que o cliente vê' },
}
export const UmAchado = { args: { fotos: FOTOS, achados: 1 } }
export const SemFotos = { args: {} }
