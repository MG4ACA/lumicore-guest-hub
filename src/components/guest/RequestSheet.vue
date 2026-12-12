<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useProperty } from '../../composables/useProperty';
import type { Service } from '../../types/property';
import { whatsappLink } from '../../utils/links';

const props = defineProps<{ service: Service }>();
const emit = defineEmits<{ close: [] }>();

const route = useRoute();
const property = useProperty();

const date = ref('');
const time = ref('');
const people = ref(2);
const note = ref('');

const now = new Date();
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const room = computed(() => {
  const value = route.query.room;
  return typeof value === 'string' && /^[a-z0-9]{1,10}$/i.test(value) ? value : '';
});

const canSend = computed(
  () =>
    date.value >= today &&
    time.value !== '' &&
    Number.isInteger(people.value) &&
    people.value >= 1 &&
    people.value <= 10,
);

function send() {
  if (!canSend.value || !property.value) return;
  const lines = [
    `Hello ${property.value.name}, I'd like to request ${props.service.name}.`,
    room.value ? `Room: ${room.value}` : '',
    `Date: ${date.value}  Time: ${time.value}  People: ${people.value}`,
    note.value.trim() ? `Note: ${note.value.trim()}` : '',
  ];
  window.open(
    whatsappLink(property.value.whatsapp, lines.filter(Boolean).join('\n')),
    '_blank',
    'noopener',
  );
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close');
}

let previousOverflow = '';
onMounted(() => {
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  window.addEventListener('keydown', onKey);
});
onUnmounted(() => {
  document.body.style.overflow = previousOverflow;
  window.removeEventListener('keydown', onKey);
});
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-[100] flex items-end justify-center bg-black/40"
      :style="{ '--color-brand': property?.brandColor }"
      @click.self="emit('close')"
    >
      <form
        class="flex max-h-[90svh] w-full max-w-md flex-col rounded-t-3xl bg-surface text-ink"
        role="dialog"
        aria-modal="true"
        :aria-label="service.name"
        @submit.prevent="send"
      >
        <h2 class="px-6 pt-6 pb-3 font-display text-xl">{{ service.name }}</h2>

        <div class="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 pb-4">
          <label class="block text-sm font-medium">
            Date
            <input
              v-model="date"
              type="date"
              :min="today"
              required
              class="mt-1 block h-12 w-full rounded-xl border border-sand px-3 text-base"
            />
          </label>
          <label class="block text-sm font-medium">
            Time
            <input
              v-model="time"
              type="time"
              required
              class="mt-1 block h-12 w-full rounded-xl border border-sand px-3 text-base"
            />
          </label>
          <label class="block text-sm font-medium">
            People (1-10)
            <input
              v-model.number="people"
              type="number"
              min="1"
              max="10"
              required
              class="mt-1 block h-12 w-full rounded-xl border border-sand px-3 text-base"
            />
          </label>
          <label class="block text-sm font-medium">
            Note (optional)
            <input
              v-model="note"
              type="text"
              maxlength="200"
              class="mt-1 block h-12 w-full rounded-xl border border-sand px-3 text-base"
            />
          </label>
        </div>

        <div
          class="grid grid-cols-[1fr_2fr] gap-3 border-t border-sand px-6 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
        >
          <button
            type="button"
            class="h-12 rounded-full bg-cream font-medium"
            @click="emit('close')"
          >
            Close
          </button>
          <button
            type="submit"
            :disabled="!canSend"
            class="h-12 whitespace-nowrap rounded-full bg-brand font-medium text-white disabled:opacity-40"
          >
            Send on WhatsApp
          </button>
        </div>
      </form>
    </div>
  </Teleport>
</template>
