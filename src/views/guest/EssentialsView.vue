<template>
  <main v-if="property" class="px-6 py-8">
    <h2 class="font-display text-2xl text-ink">Essentials</h2>

    <div class="mt-6 flex flex-col gap-4">
      <div class="rounded-2xl bg-surface p-6 shadow-sm">
        <h3 class="flex items-center gap-2 font-semibold text-brand">
          <i class="pi pi-wifi"></i> Wi-Fi
        </h3>
        <p class="mt-2 text-sm text-muted">Network: {{ property.wifi.network }}</p>
        <div class="mt-4 flex items-center justify-between rounded-lg bg-cream p-3">
          <span class="font-mono font-medium text-ink">
            {{ property.wifi.showPassword ? property.wifi.password : 'Ask reception' }}
          </span>
          <button
            v-if="property.wifi.showPassword"
            @click="copyWifi"
            class="text-xs font-semibold text-brand underline"
          >
            {{ copied ? 'Copied!' : 'Copy' }}
          </button>
        </div>
      </div>

      <div class="rounded-2xl bg-surface p-6 shadow-sm">
        <h3 class="flex items-center gap-2 font-semibold text-brand">
          <i class="pi pi-clock"></i> Schedule
        </h3>
        <p class="mt-2 text-sm text-muted">Check-in: {{ property.checkIn }}</p>
        <p class="text-sm text-muted">Check-out: {{ property.checkOut }}</p>
      </div>

      <div class="rounded-2xl bg-surface p-6 shadow-sm">
        <h3 class="flex items-center gap-2 font-semibold text-brand">
          <i class="pi pi-sun"></i> Breakfast
        </h3>
        <p class="mt-2 text-sm text-muted">{{ property.breakfast }}</p>
      </div>

      <div class="rounded-2xl bg-surface p-6 shadow-sm">
        <h3 class="flex items-center gap-2 font-semibold text-brand">
          <i class="pi pi-shield"></i> House Rules
        </h3>
        <ul class="mt-2 list-inside list-disc text-sm text-muted">
          <li v-for="rule in property.houseRules" :key="rule" class="mt-1">{{ rule }}</li>
        </ul>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useProperty } from '../../composables/useProperty';

const property = useProperty();
const copied = ref(false);

function copyWifi() {
  if (!property.value?.wifi.showPassword) return;
  navigator.clipboard.writeText(property.value.wifi.password);
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}
</script>

