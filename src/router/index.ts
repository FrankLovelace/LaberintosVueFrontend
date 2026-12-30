import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const BASE_TITLE = 'Laberintos Praderas'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 96,
      }
    }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: `${BASE_TITLE} | Fabricación de Laberintos Infantiles y Áreas de Juego`,
      },
    },
    {
      path: '/servicios',
      name: 'servicios',
      component: () => import('../views/ServicesView.vue'),
      meta: {
        title: `Soluciones y Fabricación | ${BASE_TITLE}`,
      },
    },
    {
      path: '/proyectos',
      name: 'proyectos',
      component: () => import('../views/ProyectosView.vue'),
      meta: {
        title: `Proyectos y Galería de Obra | ${BASE_TITLE}`,
      },
    },
    {
      path: '/clientes',
      name: 'clientes',
      component: () => import('../views/ClientesView.vue'),
      meta: {
        title: `Clientes Comerciales | ${BASE_TITLE}`,
      },
    },
    {
      path: '/sobre-nosotros',
      name: 'sobre-nosotros',
      component: () => import('../views/AboutView.vue'),
      meta: {
        title: `Sobre Nosotros | ${BASE_TITLE}`,
      },
    },
    {
      path: '/contacto',
      name: 'contacto',
      component: () => import('../views/ContactView.vue'),
      meta: {
        title: `Cotización y Contacto | ${BASE_TITLE}`,
      },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.afterEach((to) => {
  const pageTitle = typeof to.meta.title === 'string' ? to.meta.title : BASE_TITLE
  document.title = pageTitle
})

export default router
