import { inject, type Ref } from 'vue';
import type { Property } from '../types/property';

export function useProperty() {
  const property = inject<Ref<Property | null>>('property');
  if (!property) {
    throw new Error('useProperty must be used within GuestLayout');
  }
  return property;
}
