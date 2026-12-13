import type { Property } from '../types/property';

export const lagoonNest: Property = {
  slug: 'lagoon-nest',
  name: 'Lagoon Nest',
  tagline: 'A quiet stay by the lagoon',
  welcome:
    'Welcome to Lagoon Nest, where tranquil waters and warm Sri Lankan hospitality meet. We hope you enjoy a relaxing and memorable stay with us.',
  cover: '/images/lagoon-nest/cover.jpg',
  brandColor: '#2F5D45',
  whatsapp: '94705045099',
  phone: '+94705045099',
  address: 'Lagoon Road, Negombo (sample address)',
  addressSinhala: 'කලපු පාර, මීගමුව',
  nameSinhala: 'ලගූන් නෙස්ට්',
  mapQuery: 'Negombo Lagoon',
  reviewUrl: '',
  wifi: {
    network: 'LagoonNest_Guest',
    password: 'welcome2026',
    showPassword: true,
  },
  checkIn: '2:00 PM',
  checkOut: '11:00 AM',
  breakfast: '7:30 - 10:00 AM, garden terrace',
  houseRules: [
    'Quiet hours are between 10:00 PM and 7:00 AM.',
    'Smoking is allowed only in designated outdoor garden areas.',
    'Please treat the property and wildlife with care and respect.',
    'Ensure all room keys and gate cards are returned at check-out.',
  ],
  services: [
    {
      id: 'breakfast-extra',
      name: 'Extra Breakfast',
      description: 'Traditional Sri Lankan or continental breakfast prepared fresh on order.',
      priceNote: 'From LKR 1,500',
      image: '/images/lagoon-nest/breakfast-extra.jpg',
    },
    {
      id: 'dinner',
      name: 'Lagoon Dinner',
      description:
        'Home-cooked coastal seafood curry and seasonal specialties served under the stars.',
      priceNote: 'From LKR 3,000',
      image: '/images/lagoon-nest/dinner.jpg',
    },
    {
      id: 'laundry',
      name: 'Laundry Service',
      description: 'Same-day washing, drying, and folding service for your clothes.',
      priceNote: 'From LKR 1,200',
      image: '/images/lagoon-nest/laundry.jpg',
    },
    {
      id: 'airport',
      name: 'Airport Transfer',
      description:
        'Comfortable air-conditioned private transfer to or from Bandaranaike International Airport.',
      priceNote: 'From LKR 4,500',
      image: '/images/lagoon-nest/airport.jpg',
    },
    {
      id: 'lagoon-tour',
      name: 'Lagoon Boat Tour',
      description:
        'A serene boat safari exploring local mangroves, birdlife, and coastal waterways.',
      priceNote: 'From LKR 5,000',
      image: '/images/lagoon-nest/lagoon-tour.jpg',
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
      id: 'beach',
      name: 'Negombo Beach',
      category: 'Attraction',
      description:
        'Golden sandy shores ideal for sunset walks, sea breezes, and relaxing by the ocean.',
      image: '/images/lagoon-nest/beach.jpg',
      mapQuery: 'Negombo Beach',
    },
    {
      id: 'canal',
      name: 'Hamilton Canal Negombo',
      category: 'Activity',
      description:
        'A historic Dutch-era waterway perfect for leisurely kayak rides and scenic strolls.',
      image: '/images/lagoon-nest/canal.jpg',
      mapQuery: 'Hamilton Canal Negombo',
    },
    {
      id: 'fish-market',
      name: 'Negombo Fish Market',
      category: 'Food',
      description:
        'Vibrant and authentic market offering fresh daily catches right off the fishing boats.',
      image: '/images/lagoon-nest/fish-market.jpg',
      mapQuery: 'Negombo Fish Market',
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
