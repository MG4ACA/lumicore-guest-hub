<template>
  <main v-if="property" class="flex flex-col gap-4 pb-8">
    <div class="relative h-[42svh] min-h-[260px] max-h-[380px] w-full">
      <SmartImage :src="property.cover" :alt="property.name" container-class="h-full w-full" loading="eager" />
      <div class="absolute inset-0 bg-black/40" />
      <div class="absolute bottom-6 left-6 right-6 text-white">
        <span v-if="route.query.room" class="mb-2 inline-block rounded-full bg-accent px-3 py-1 text-xs">
          Room {{ route.query.room }}
        </span>
        <h1 class="font-display text-4xl leading-tight">{{ property.name }}</h1>
        <p class="mt-2 text-lg opacity-90">{{ property.tagline }}</p>
      </div>
    </div>

    <div class="px-6">
      <p class="text-muted leading-relaxed">{{ property.welcome }}</p>

      <div class="mt-6 grid grid-cols-2 gap-4">
        <button
          @click="copyWifi"
          class="flex flex-col items-center justify-center gap-2 rounded-2xl bg-surface p-4 text-ink shadow-sm transition-active"
        >
          <i class="pi pi-wifi text-2xl text-brand" />
          <span class="text-xs font-semibold">{{ copied ? 'Copied!' : 'Wi-Fi' }}</span>
        </button>
        <a
          :href="`tel:${property.phone}`"
          class="flex flex-col items-center justify-center gap-2 rounded-2xl bg-surface p-4 text-ink shadow-sm transition-active"
        >
          <i class="pi pi-phone text-2xl text-brand" />
          <span class="text-xs font-semibold">Call</span>
        </a>
        <a
          :href="mapLink(property.mapQuery)"
          target="_blank"
          class="flex flex-col items-center justify-center gap-2 rounded-2xl bg-surface p-4 text-ink shadow-sm transition-active"
        >
          <i class="pi pi-map-marker text-2xl text-brand" />
          <span class="text-xs font-semibold">Directions</span>
        </a>
        <a
          :href="whatsappLink(property.whatsapp, 'Hello, I am a guest at your property.')"
          target="_blank"
          class="flex flex-col items-center justify-center gap-2 rounded-2xl bg-surface p-4 text-ink shadow-sm transition-active"
        >
          <i class="pi pi-whatsapp text-2xl text-brand" />
          <span class="text-xs font-semibold">WhatsApp</span>
        </a>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useProperty } from '../../composables/useProperty';
import { mapLink, whatsappLink } from '../../utils/links';
import SmartImage from '../../components/guest/SmartImage.vue';

const property = useProperty();
const route = useRoute();
const copied = ref(false);

function copyWifi() {
  if (!property.value?.wifi.showPassword) return;
  navigator.clipboard.writeText(property.value.wifi.password);
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}
</script>

