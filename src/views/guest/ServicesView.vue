<template>
  <main v-if="property" class="px-6 py-8">
    <h2 class="font-display text-2xl text-ink">Services</h2>
    <div class="mt-6 flex flex-col gap-4">
      <div v-for="service in property.services" :key="service.id" class="rounded-2xl bg-surface p-4 shadow-sm">
        <div v-if="service.image" class="relative aspect-[4/3] w-full overflow-hidden rounded-xl mb-3">
          <SmartImage :src="service.image" :alt="service.name" loading="lazy" class="h-full w-full object-cover" />
        </div>
        <h3 class="mt-3 font-semibold text-ink text-[15px]">{{ service.name }}</h3>
        <p class="mt-1 text-[15px] text-muted">{{ service.description }}</p>
        <div class="mt-3 flex items-center justify-between">
          <span class="text-[15px] font-medium text-brand">{{ service.priceNote }}</span>
          <button
            @click="openRequest(service)"
            class="rounded-full bg-brand px-4 py-2 text-[15px] font-semibold text-white"
          >
            Request
          </button>
        </div>
      </div>
    </div>
    <p class="mt-6 text-[15px] text-muted">Demo property. Prices are examples.</p>
    <RequestSheet v-if="selectedService" :service="selectedService" @close="selectedService = null" />
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useProperty } from '../../composables/useProperty';
import SmartImage from '../../components/guest/SmartImage.vue';
import RequestSheet from '../../components/guest/RequestSheet.vue';
import type { Service } from '../../types/property';

const property = useProperty();
const selectedService = ref<Service | null>(null);

function openRequest(service: Service) {
  selectedService.value = service;
}
</script>

