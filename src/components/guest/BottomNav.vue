<template>
  <nav
    class="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-sand bg-surface px-safe-pb"
  >
    <RouterLink
      v-for="item in navItems"
      :key="item.path"
      :to="{ path: `/p/${property?.slug}/${item.path}`, query: route.query }"
      class="flex flex-col items-center gap-1 text-[10px] font-medium text-muted transition-colors"
      :class="{ 'text-[var(--color-brand)]': isActive(item.path) }"
    >
      <i :class="['pi', item.icon, 'text-xl']"></i>
      {{ item.label }}
    </RouterLink>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useProperty } from '../../composables/useProperty';

const route = useRoute();
const property = useProperty();

const navItems = [
  { label: 'Welcome', icon: 'pi-home', path: '' },
  { label: 'Essentials', icon: 'pi-info-circle', path: 'essentials' },
  { label: 'Services', icon: 'pi-list', path: 'services' },
  { label: 'Explore', icon: 'pi-map-marker', path: 'explore' },
  { label: 'Contact', icon: 'pi-phone', path: 'contact' },
];

function isActive(path: string) {
  const pathParts = route.path.split('/');
  const current = pathParts[pathParts.length - 1];
  return current === (path || property.value?.slug);
}
</script>
