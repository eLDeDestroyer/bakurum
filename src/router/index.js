import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import ExamplePage from '../pages/ExamplePage.vue'
import ProtectPage from '../pages/ProtectPage.vue'
import QuizPage from '../pages/QuizPage.vue'

const routes = [
  {
    path: '/',
    name: 'Quiz', // Renamed from Home to Quiz logic
    component: QuizPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/example',
    name: 'Example',
    component: ExamplePage
  },
  {
    path: '/protect',
    name: 'Protect',
    component: ProtectPage
  },
  // Removed old /quiz route since it's now /
]

import { store } from '../store'

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    if (!store.state.isAuthenticated) {
      next('/protect')
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
