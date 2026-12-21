const blog = () => import('../views/BlogView.vue')

export const routes = [
  { path: '/', component: () => import('../views/HomeView.vue') },
  {
    path: '/raio-x',
    component: () => import('../views/RaioXView.vue'),
    meta: { semMenu: true, ctaForm: '#form-raiox' },
  },
  { path: '/obrigado', component: () => import('../views/ObrigadoView.vue'), meta: { semMenu: true, noindex: true } },
  { path: '/diagnostico', component: () => import('../views/DiagnosticoView.vue') },
  { path: '/metodo', component: () => import('../views/MetodoView.vue') },
  // /blog e o tema são a mesma página (o tema só filtra a lista): o mesmo componente evita refazer a página ao filtrar
  { path: '/blog', component: blog },
  // o pilar vem antes do :slug para não ser engolido por ele
  { path: '/blog/pilar/:pilar', component: blog },
  { path: '/blog/:slug', component: () => import('../views/ArtigoView.vue') },
  { path: '/privacidade', component: () => import('../views/PrivacidadeView.vue') },
  {
    path: '/guia-de-componentes',
    component: () => import('../views/GuiaComponentesView.vue'),
    meta: { noindex: true },
  },
  { path: '/404', component: () => import('../views/NotFoundView.vue'), meta: { noindex: true } },
  { path: '/:pathMatch(.*)*', component: () => import('../views/NotFoundView.vue'), meta: { noindex: true } },
]
