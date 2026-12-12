import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/p/lagoon-nest',
    },
    {
      path: '/p/:slug',
      name: 'guest',
      component: () => import('../views/GuestView.vue'),
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/AdminView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/p/lagoon-nest',
    },
  ],
});

export default router;

