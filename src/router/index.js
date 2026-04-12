import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '../lib/supabase'

// 1. Importamos las vistas (Asegúrate de que los nombres de archivo coincidan)
import Dashboard from '../views/Dashboard.view.vue'
import Login from '../views/LoginView.vue'
import EstudiantesView from '../views/EstudiantesView.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: Dashboard
  },
  {
    path: '/login',
    name: 'login',
    component: Login
  },
  {
    path: '/estudiantes',
    name: 'estudiantes',
    component: EstudiantesView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 2. Guard de Seguridad: Protege las rutas del profesor
router.beforeEach(async (to) => {
  const { data: { session } } = await supabase.auth.getSession()

  // Si no hay sesión y el usuario no va al login, mandarlo al login
  if (!session && to.path !== '/login') {
    return '/login'
  }
  
  // Si ya hay sesión y el usuario intenta entrar al login, mandarlo al dashboard
  if (session && to.path === '/login') {
    return '/'
  }
})

export default router