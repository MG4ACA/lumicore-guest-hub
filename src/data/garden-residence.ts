import type { Property } from '../types/property';

export const gardenResidence: Property = {
  slug: 'garden-residence',
  name: 'Garden Residence',
  tagline: 'A quiet garden villa in Battaramulla',
  welcome:
    'Welcome to our peaceful garden villa in the heart of Battaramulla. Relax and unwind in your private sanctuary.',
  cover: '/images/garden-residence/cover.jpg',
  brandColor: '#2F5D45',
  whatsapp: '94725045089',
  phone: '+94725045089',
  address: 'Sample Road, Battaramulla',
  addressSinhala: 'සාම්පල් පාර, බත්තරමුල්ල',
  nameSinhala: 'ගාඩන් රෙසිඩන්ස්',
  mapQuery: 'Battaramulla',
  reviewUrl: 'https://maps.app.goo.gl/Sh1AFzqCDQoz9kQz9',
  wifi: { network: 'Garden_Res_Guest', password: 'welcome2026', showPassword: true },
  checkIn: '2:00 PM',
  checkOut: '11:00 AM',
  breakfast: '7:30 - 10:00 AM, main veranda',
  houseRules: ['Quiet hours after 10 PM', 'No smoking inside'],
  services: [
    {
      id: 'breakfast-extra',
      name: 'Extra Breakfast',
      description: 'Freshly prepared.',
      priceNote: 'LKR 1,500',
      image: '/images/garden-residence/breakfast-extra.jpg',
    },
    {
      id: 'dinner',
      name: 'Dinner',
      description: 'Local specialties.',
      priceNote: 'LKR 3,000',
      image: '/images/garden-residence/dinner.jpg',
    },
    {
      id: 'laundry',
      name: 'Laundry Service',
      description: 'Same-day service.',
      priceNote: 'LKR 1,000',
      image: '/images/garden-residence/laundry.jpg',
    },
    {
      id: 'airport',
      name: 'Airport Transfer',
      description: 'Private taxi.',
      priceNote: 'LKR 5,000',
      image: '/images/garden-residence/airport.jpg',
    },
    {
      id: 'late-checkout',
      name: 'Late Check-out',
      description: 'Subject to availability',
      priceNote: 'Upon request',
    },
  ],
  places: [
    {
      id: 'lake',
      name: 'Diyawanna Lake',
      category: 'Attraction',
      description: 'Scenic lake.',
      image: '/images/garden-residence/lake.jpg',
      mapQuery: 'Diyawanna Lake',
    },
    {
      id: 'wetland',
      name: 'Beddagana Wetland Park',
      category: 'Activity',
      description: 'Nature park.',
      image: '/images/garden-residence/wetland.jpg',
      mapQuery: 'Beddagana Wetland Park',
    },
    {
      id: 'waters-edge',
      name: 'Waters Edge',
      category: 'Food',
      description: 'Lakeside dining.',
      image: '/images/garden-residence/lakeside-dining.jpg',
      mapQuery: 'Waters Edge',
    },
  ],
  emergency: [
    {
      label: 'Police',
      number: '119',
    },
    {
      label: 'Ambulance (Suwa Seriya)',
      number: '1990',
    },
    {
      label: 'Fire',
      number: '110',
    },
  ],
};
