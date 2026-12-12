<template>
  <div v-if="loading" class="flex min-h-screen items-center justify-center">Loading...</div>
  <div v-else-if="!property" class="flex min-h-screen items-center justify-center">Property not found</div>
  <div v-else :style="{ '--color-brand': property.brandColor }" class="min-h-screen bg-cream text-ink">
    <div class="mx-auto max-w-md pb-20">
      <RouterView :property="property" />
    </div>
    <BottomNav />
  </div>
</template>

<script setup lang="ts">
import { ref, provide, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { getProperty } from '../services/property.service';
import type { Property } from '../types/property';
import BottomNav from '../components/guest/BottomNav.vue';

const route = useRoute();
const property = ref<Property | null>(null);
const loading = ref(true);

async function loadProperty() {
  loading.value = true;
  property.value = await getProperty(route.params.slug as string);
  loading.value = false;
}

provide('property', property);

onMounted(loadProperty);
watch(() => route.params.slug, loadProperty);
</script>
