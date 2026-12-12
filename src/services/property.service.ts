import { lagoonNest } from '../data/lagoon-nest';
import type { Property } from '../types/property';

export async function getProperty(slug: string): Promise<Property | null> {
  if (slug === 'lagoon-nest') {
    return lagoonNest;
  }
  return null;
}
