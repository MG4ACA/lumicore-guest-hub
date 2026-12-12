import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/p/demo-property',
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
      redirect: '/p/demo-property',
    },
  ],
});

export default router;
