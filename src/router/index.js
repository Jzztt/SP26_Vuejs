import DataBinding from '@/components/DataBinding.vue'
import Home from '@/components/Home.vue'
import ReactiveState from '@/components/ReactiveState.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/data-binding',
      name: 'data-binding',
      component: DataBinding,
    },
    {
      path: '/reactive-state',
      name: 'reactive-state',
      component: ReactiveState,
    },
    {
      path: '/conditional-rendering',
      name: 'conditional-rendering',
      component: ConditionalRendering,
    },
  ],
})

export default router
