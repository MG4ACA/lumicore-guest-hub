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
      component: () => import('../layouts/GuestLayout.vue'),
      children: [
        { path: '', name: 'welcome', component: () => import('../views/guest/WelcomeView.vue') },
        { path: 'essentials', name: 'essentials', component: () => import('../views/guest/EssentialsView.vue') },
        { path: 'services', name: 'services', component: () => import('../views/guest/ServicesView.vue') },
        { path: 'explore', name: 'explore', component: () => import('../views/guest/ExploreView.vue') },
        { path: 'contact', name: 'contact', component: () => import('../views/guest/ContactView.vue') },
      ],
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

