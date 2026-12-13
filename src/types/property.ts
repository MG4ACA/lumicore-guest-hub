export interface Service {
  id: string;
  name: string;
  description: string;
  priceNote: string;
  image?: string;
}

export interface Place {
  id: string;
  name: string;
  category: 'Attraction' | 'Food' | 'Activity';
  description: string;
  image: string;
  mapQuery: string;
}

export interface Property {
  slug: string;
  name: string;
  tagline: string;
  welcome: string;
  cover: string;
  brandColor: string;
  whatsapp: string;
  phone: string;
  address: string;
  addressSinhala: string;
  nameSinhala: string;
  mapQuery: string;
  reviewUrl: string;
  wifi: { network: string; password: string; showPassword: boolean };
  checkIn: string;
  checkOut: string;
  breakfast: string;
  houseRules: string[];
  services: Service[];
  places: Place[];
  emergency: { label: string; number: string }[];
}
