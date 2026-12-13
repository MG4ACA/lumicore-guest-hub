<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { useProperty } from '../../composables/useProperty';
import { mapLink, whatsappLink } from '../../utils/links';

const property = useProperty();
const showDriverCard = ref(false);

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') showDriverCard.value = false;
}
onMounted(() => window.addEventListener('keydown', onKey));
onUnmounted(() => window.removeEventListener('keydown', onKey));
</script>

<template>
  <main v-if="property" class="mx-auto max-w-md space-y-4 px-6 pt-8 pb-28">
    <h1 class="font-display text-2xl">Contact</h1>

    <a
      :href="whatsappLink(property.whatsapp, `Hello ${property.name}`)"
      target="_blank"
      rel="noopener"
      class="flex items-center gap-4 rounded-2xl bg-surface p-4 shadow-sm"
    >
      <i class="pi pi-whatsapp text-xl text-brand" />
      <span class="font-medium">WhatsApp Reception</span>
    </a>
    <a
      :href="`tel:${property.phone}`"
      class="flex items-center gap-4 rounded-2xl bg-surface p-4 shadow-sm"
    >
      <i class="pi pi-phone text-xl text-brand" />
      <span class="font-medium">Call Reception</span>
    </a>
    <a
      :href="mapLink(property.mapQuery)"
      target="_blank"
      rel="noopener"
      class="flex items-center gap-4 rounded-2xl bg-surface p-4 shadow-sm"
    >
      <i class="pi pi-map-marker text-xl text-brand" />
      <span class="font-medium">Directions</span>
    </a>

    <button
      type="button"
      class="h-14 w-full rounded-full bg-brand font-medium text-white"
      @click="showDriverCard = true"
    >
      Show to driver
    </button>

    <a
      v-if="property.reviewUrl"
      :href="property.reviewUrl"
      target="_blank"
      rel="noopener"
      class="block rounded-full border border-sand py-4 text-center font-medium"
    >
      <i class="pi pi-star mr-2" /> Review us on Google
    </a>
    <p v-if="property.reviewUrl" class="text-center text-xs text-muted">Demo: opens Lumicore Labs</p>

    <section class="rounded-2xl bg-surface p-4 shadow-sm">
      <h2 class="mb-2 font-medium">Emergency Numbers</h2>
      <a
        v-for="item in property.emergency"
        :key="item.number"
        :href="`tel:${item.number}`"
        class="flex min-h-11 items-center justify-between text-sm"
      >
        <span class="text-muted">{{ item.label }}</span>
        <span class="font-semibold">{{ item.number }}</span>
      </a>
    </section>

    <Teleport to="body">
      <div
        v-if="showDriverCard"
        role="dialog"
        aria-modal="true"
        aria-label="Show to driver"
        class="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-white p-6 text-center text-black"
        :style="{ '--color-brand': property.brandColor }"
      >
        <div class="my-auto space-y-4">
          <p lang="si" class="text-5xl font-bold leading-snug">{{ property.nameSinhala }}</p>
          <p lang="si" class="text-4xl leading-snug">{{ property.addressSinhala }}</p>
          <p class="pt-6 text-2xl font-semibold">{{ property.name }}</p>
          <p class="text-lg">{{ property.address }}</p>
        </div>
        <a
          :href="mapLink(property.mapQuery)"
          target="_blank"
          rel="noopener"
          class="mb-3 block shrink-0 rounded-full bg-brand py-4 font-medium text-white"
        >
          Open map
        </a>
        <button
          type="button"
          class="h-14 shrink-0 rounded-full border border-black font-medium"
          @click="showDriverCard = false"
        >
          Close
        </button>
      </div>
    </Teleport>
  </main>
</template>
