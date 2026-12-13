import { lagoonNest } from '../data/lagoon-nest';
import { gardenResidence } from '../data/garden-residence';
import type { Property } from '../types/property';

export async function getProperty(slug: string): Promise<Property | null> {
  if (slug === 'lagoon-nest') {
    return lagoonNest;
  }
  if (slug === 'garden-residence') {
    return gardenResidence;
  }
  return null;
}

