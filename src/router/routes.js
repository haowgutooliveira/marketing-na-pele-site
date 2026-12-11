export const routes = [
  { path: '/', component: () => import('../views/HomeView.vue') },
  { path: '/raio-x', component: () => import('../views/RaioXView.vue'), meta: { semMenu: true } },
  { path: '/obrigado', component: () => import('../views/ObrigadoView.vue'), meta: { semMenu: true, noindex: true } },
  { path: '/diagnostico', component: () => import('../views/DiagnosticoView.vue') },
  { path: '/metodo', component: () => import('../views/MetodoView.vue') },
  { path: '/sobre', component: () => import('../views/SobreView.vue') },
  { path: '/blog', component: () => import('../views/BlogView.vue') },
  // o pilar vem antes do :slug para não ser engolido por ele
  { path: '/blog/pilar/:pilar', component: () => import('../views/PilarView.vue') },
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
