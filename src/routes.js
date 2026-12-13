export const routes = [
  { path: '/', name: 'home', component: () => import('./pages/HomePage.vue') },
  { path: '/impressum', name: 'impressum', component: () => import('./pages/ImpressumPage.vue') },
  { path: '/datenschutz', name: 'datenschutz', component: () => import('./pages/DatenschutzPage.vue') },
  // Wird als /404/index.html vorgerendert und im Postbuild nach /404.html kopiert
  { path: '/404', name: 'not-found-page', component: () => import('./pages/NotFoundPage.vue') },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('./pages/NotFoundPage.vue') },
]
