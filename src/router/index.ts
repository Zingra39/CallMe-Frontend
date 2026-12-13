import { createRouter, createWebHistory } from 'vue-router'
import ContactListView from '@/views/ContactListView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'contacts',
      component: ContactListView,
    },
    {
      path: '/contacts/new',
      name: 'contact-new',
      component: () => import('@/views/ContactCreateView.vue'),
    },
    {
      path: '/contacts/:id',
      name: 'contact-details',
      component: () => import('@/views/ContactDetailView.vue'),
      props: true,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'contacts' },
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
})
