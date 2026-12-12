<template>
  <nav class="fixed bottom-0 left-0 right-0 z-50 border-t border-sand bg-surface px-safe-pb">
    <div class="mx-auto flex h-16 max-w-md items-center justify-around">
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="{ path: `/p/${property?.slug}/${item.path}`, query: route.query }"
        class="flex flex-col items-center gap-1 rounded-2xl px-3 py-2 text-[10px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand"
        :class="[
          isActive(item.path) ? 'font-bold text-[var(--color-brand)]' : 'text-muted'
        ]"
      >
        <span
          class="flex h-10 w-10 items-center justify-center rounded-full"
          :class="[isActive(item.path) ? 'bg-[var(--color-brand)]/12' : 'bg-transparent']"
        >
          <i :class="['pi', item.icon, 'text-xl']"></i>
        </span>
        {{ item.label }}
      </RouterLink>
    </div>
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
