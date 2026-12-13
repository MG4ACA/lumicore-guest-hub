<template>
  <main v-if="property" class="px-6 py-8 pb-24">
    <h2 class="font-display text-2xl text-ink">Explore</h2>

    <div class="mt-4 flex flex-wrap gap-2" role="group" aria-label="Category filter">
      <button
        v-for="cat in categories"
        :key="cat"
        @click="activeCategory = cat"
        class="rounded-full px-4 py-1.5 text-sm font-medium transition-colors"
        :class="[
          activeCategory === cat
            ? 'bg-brand text-white'
            : 'bg-cream text-muted hover:bg-sand'
        ]"
        :aria-pressed="activeCategory === cat"
      >
        {{ cat }}
      </button>
    </div>

    <div class="mt-6 flex flex-col gap-4">
      <div
        v-for="place in filteredPlaces"
        :key="place.id"
        class="rounded-2xl bg-surface overflow-hidden shadow-sm"
      >
          <div class="relative aspect-[4/3] w-full overflow-hidden">
            <SmartImage :src="place.image" :alt="`Illustrative image: ${place.name}`" loading="lazy" class="h-full w-full object-cover" />
            <span class="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-1 text-[10px] text-white">Illustrative image</span>
          </div>
        <div class="p-4">
          <div class="flex items-center justify-between">
            <h3 class="font-semibold text-ink">{{ place.name }}</h3>
            <span class="rounded-full bg-cream px-3 py-1 text-xs font-medium text-muted">{{ place.category }}</span>
          </div>
          <p class="mt-2 text-sm text-muted">{{ place.description }}</p>
          <a
            :href="mapLink(place.mapQuery)"
            target="_blank"
            class="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand"
          >
            Directions
            <i class="pi pi-map-marker" />
          </a>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useProperty } from '../../composables/useProperty';
import SmartImage from '../../components/guest/SmartImage.vue';
import { mapLink } from '../../utils/links';

const property = useProperty();
const activeCategory = ref('All');
const categories = ['All', 'Attraction', 'Food', 'Activity'] as const;

const filteredPlaces = computed(() => {
  if (!property.value) return [];
  if (activeCategory.value === 'All') return property.value.places;
  return property.value.places.filter(p => p.category === activeCategory.value);
});
</script>

