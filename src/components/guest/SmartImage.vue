<template>
  <div class="relative overflow-hidden bg-sand" :class="containerClass">
    <img
      v-if="!error"
      :src="src"
      :alt="alt"
      :loading="loading"
      class="h-full w-full object-cover"
      @error="error = true"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  src: string;
  alt: string;
  loading?: 'lazy' | 'eager';
  containerClass?: string;
}>();

const error = ref(false);
</script>
