import ConditionalRendering from '@/components/ConditionalRendering.vue'
import DataBinding from '@/components/DataBinding.vue'
import EventBinding from '@/components/EventBinding.vue'
import FormBinding from '@/components/FormBinding.vue'
import FormCreateProduct from '@/components/FormCreateProduct.vue'
import FormEditProduct from '@/components/FormEditProduct.vue'
import Home from '@/components/Home.vue'
import Product from '@/components/Product.vue'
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
    {
      path: '/event-binding',
      name: 'event-binding',
      component: EventBinding,
    },
    {
      path: '/form-binding',
      name: 'form-binding',
      component: FormBinding,
    },
    {
      path: '/product',
      name: 'product',
      component: Product,
    },

    {
      path: '/create-product',
      name: 'create-product',
      component: FormCreateProduct,
    },
    {
      path: '/create-product',
      name: 'create-product',
      component: FormCreateProduct,
    },
    {
      path: '/edit-product/:id',
      name: 'edit-product',
      component: FormEditProduct,
    }


  ],
})

export default router
