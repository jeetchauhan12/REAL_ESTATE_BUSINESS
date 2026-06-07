/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property, Testimonial, GoogleReview, SuccessStory, FAQItem } from './types';

export const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    name: 'The Golden Crest Villa',
    location: 'Aero Drive, Alibaug, Mumbai',
    price: 185000000, // ₹18.5 Crore
    currency: '₹',
    type: 'Villa',
    bedrooms: 5,
    bathrooms: 6,
    areaSize: '12,500 Sq.Ft.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    isFeatured: true,
    tag: 'Premium Luxury',
    features: ['Infinite Pool', 'Ocean View', 'Private Gym', 'Smart Automation', 'Wine Cellar', 'Elevator'],
    description: 'An architectural marvel located right on the serene cliffs of Alibaug, offering an exquisite 270-degree panorama of the Arabian Sea. Crafted with Italian marble, automated smart home fixtures, and a glass-enclosed negative-edge pool.'
  },
  {
    id: 'prop-2',
    name: 'Starlight Sky Penthouse',
    location: 'Worli Skyrail Lane, Mumbai South',
    price: 320000000, // ₹32 Crore
    currency: '₹',
    type: 'Apartment',
    bedrooms: 4,
    bathrooms: 5,
    areaSize: '8,400 Sq.Ft.',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    isFeatured: true,
    tag: 'Skyline Icon',
    features: ['Double-Height Ceiling', 'Private Jacuzzi', 'Concierge Service', 'Sky Deck', 'Chef Kitchen', '3-Car Valet'],
    description: 'Elevated luxury on the 54th floor of Mumbai’s most iconic tower. This spectacular double-height penthouse is a masterpiece of modern metropolitan luxury, featuring a custom wraparound terrace, solid quartz surfaces, and fully glazed panoramic walls.'
  },
  {
    id: 'prop-3',
    name: 'The Obsidian Corporate Plaza',
    location: 'BKC Financial Arc, Bandra Kurla Complex',
    price: 450000000, // ₹45 Crore
    currency: '₹',
    type: 'Commercial',
    areaSize: '24,000 Sq.Ft.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    isFeatured: true,
    tag: 'Corporate Asset',
    features: ['LEED Platinum', 'Fibre Optic Ring', 'Double Core Elevators', '120-Bay Parking', 'Executive Cafe'],
    description: 'A premium, modern, glass-curtain institutional headquarters in the heart of BKC. Offering expansive floor plates, maximum spatial flexibility, high structural efficiency, and complete world-class smart security architecture.'
  },
  {
    id: 'prop-4',
    name: 'Serene Heights Apartment',
    location: 'Lonavala Valleys, Maharashtra',
    price: 48000000, // ₹4.8 Crore
    currency: '₹',
    type: 'Apartment',
    bedrooms: 3,
    bathrooms: 3,
    areaSize: '3,200 Sq.Ft.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    isFeatured: false,
    tag: 'Serene Nature',
    features: ['Valley Front', 'Heated Spa Pool', 'High Timber Deck', 'Solar Power Grid', 'Pet Walk Zone'],
    description: 'An elegant valley-facing modern luxury apartment positioned over looking Lonavala’s majestic canyons, designed with locally sourced basalt accents, floor-to-ceiling bi-fold doors, and a gorgeous deep private veranda.'
  },
  {
    id: 'prop-5',
    name: 'Elysian Meadow Estate Plot',
    location: 'Main Highway Sector 4, North Goa',
    price: 95000000, // ₹9.5 Crore
    currency: '₹',
    type: 'Plot',
    areaSize: '1.2 Acres',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    isFeatured: false,
    tag: 'Prime Land',
    features: ['Corner Plot', 'Gated Community Boundary', 'Clear Title', 'Water Supply Ring', '24x7 Armed Guard Patrol'],
    description: 'A highly sought-after, clear-titled lush landscape in North Goa, ideal for designing a bespoke private residential estate or an elite cluster of boutique luxury villas. Highly accessible via a dual-lane access road.'
  },
  {
    id: 'prop-6',
    name: 'The Azure Pavilion Villa',
    location: 'Coastal Ridge Road, Goa Beachfront',
    price: 155000000, // ₹15.5 Crore
    currency: '₹',
    type: 'Villa',
    bedrooms: 4,
    bathrooms: 4,
    areaSize: '6,800 Sq.Ft.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    isFeatured: false,
    tag: 'Beachfront Gem',
    features: ['Direct Beach Access', 'Indonesian Accents', 'Private Oasis Gardens', 'Smart Shade Roofs', 'Infinity Dipping Bath'],
    description: 'Blurring the boundary between indoor tranquility and ocean bliss. Azure Pavilion features warm-teak carpentry, high vault roofs, and direct stepping stone paths straight to the pristine warm beach sands of Goa.'
  },
  {
    id: 'prop-7',
    name: 'Nova Horizon Tech Hub',
    location: 'Sector V, Electronics City, Bengaluru',
    price: 280000000, // ₹28 Crore
    currency: '₹',
    type: 'Commercial',
    areaSize: '18,500 Sq.Ft.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    isFeatured: false,
    tag: 'High Yield Asset',
    features: ['Zero Outage Power', 'HVAC Air Purification', 'Integrated Datacenter Space', 'Flexible Desk Layouts'],
    description: 'Fully furnished, high-tech operations venue with prime industrial fit-outs, grade-A insulation, integrated modern smart-lighting and pre-installed heavy fiber grids optimized for marquee tech enterprises.'
  },
  {
    id: 'prop-8',
    name: 'Viceroy Landmark Estate',
    location: 'Diplomatic Enclave, New Delhi',
    price: 650000000, // ₹65 Crore
    currency: '₹',
    type: 'Investment',
    bedrooms: 7,
    bathrooms: 9,
    areaSize: '22,000 Sq.Ft.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    isFeatured: true,
    tag: 'Elite Heritage',
    features: ['Colonial Style Columns', '1.5-Acre Manicured Lawns', 'Z-Security Zone', 'Bulletproof Glazing Safehouse'],
    description: 'The epitome of high-sovereign residential luxury in the premium sector of New Delhi. High ceiling halls, vintage colonial aesthetics, massive hand-cut marble fountains, and ultra-high secure perimeter defenses.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Suhail Singhal',
    propertyPurchased: 'Starlight Sky Penthouse at Worli',
    rating: 5,
    review: 'Acquiring our penthouse through this portfolio was unlike any previous asset transaction. The absolute discretion, swift legal clearance within just 48 hours, and transparent representation of site metrics were extraordinary.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80'
  },
  {
    id: 'test-2',
    name: 'Nisha Singhania',
    propertyPurchased: 'The Golden Crest Villa in Alibaug',
    rating: 5,
    review: 'Uncompromising professionalism. The owner guided us personally through several oceanfront assets. Their legal documentation assistance made our dream second home project beautifully simple and stress-free.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80'
  },
  {
    id: 'test-3',
    name: 'Aditya Vardhan',
    propertyPurchased: 'The Obsidian Corporate Plaza (BKC)',
    rating: 5,
    review: 'Our commercial enterprise required exact specifications for tech infrastructure. The level of architectural transparency, custom space alterations support, and pricing honesty exceeded all luxury broker norms in Mumbai.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80'
  }
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    name: 'Rohan Mehra',
    verified: true,
    rating: 5,
    review: 'Superb portfolio selection. Found a spectacular investment plot in North Goa within hours. Seamless title verification support.',
    date: '2 weeks ago',
    profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80'
  },
  {
    id: 'rev-2',
    name: 'Meera Rao',
    verified: true,
    rating: 5,
    review: 'The virtual walkthrough of Elysian Meadow was exactly like the physical plot. Absolute transparency on pricing. No hidden builder markups!',
    date: '1 month ago',
    profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80'
  },
  {
    id: 'rev-3',
    name: 'Dr. Vikram Malhotra',
    verified: true,
    rating: 5,
    review: 'Top drawer service. They handled my complex commercial acquisition with pristine professional discipline. Strongly recommend for HNWIs.',
    date: '3 months ago',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80'
  }
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'story-1',
    title: 'Acquiring the Jewel of Alibaug Beach',
    category: 'Luxury Villa Ownership',
    description: 'A critical multi-generational family search for a clean beachfront sanctuary without public encroachment and complete coastal regulation clearance.',
    metric: '₹22 Crore',
    metricLabel: 'Valuation Cleared',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    clientName: 'Nisha Singhania',
    quote: 'The search for a genuine coastal title was exhaustively long until we accessed this portfolio. Direct, clean, and highly secure transaction.'
  },
  {
    id: 'story-2',
    title: 'Venture Capital Base Scaling BKC',
    category: 'Commercial Investment Success',
    description: 'Aligning high-capacity power, Grade-A spatial utility, and dual security exits for a prestigious fintech venture needing rapid deployment.',
    metric: '45 Days',
    metricLabel: 'From Tour to Signing',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    clientName: 'Arjun Singhal, COO',
    quote: 'We avoided tedious builder middle negotiations. This direct-owner platform provided exact blueprints and saved us crores in structural customization.'
  },
  {
    id: 'story-3',
    title: 'First Legacy Asset Transition',
    category: 'First Home Luxury Purchase',
    description: 'A young tech visionary solidifying their investment base in Mumbai with a state-of-the-art automated penthouse.',
    metric: '₹32 Crore',
    metricLabel: 'Iconic Sky Penthouse',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
    clientName: 'Kartik Sharma',
    quote: 'A breathtaking elevation in design and absolute honesty in paperwork. The personal involvement of the owner made my legacy investment simple.'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How does the direct real estate buying process work here?',
    answer: 'Our portfolio works on a direct-owner representation framework. Once you indicate interest in a property, you schedule a physical or high-fidelity virtual VR tour. Upon satisfaction, we provide direct access to verified architectural drawings, title deeds, and clear sale draft agreements. No multi-layer broker confusion.'
  },
  {
    id: 'faq-2',
    question: 'Do you provide on-site legal and paperwork support?',
    answer: 'Yes, absolutely. We have a dedicated, elite team of real estate legal experts who handle all state-level registrations, RERA compliance check validations, municipal NOCs, and home loan certifications directly so that you get a pristine, fully verified asset transfer.'
  },
  {
    id: 'faq-3',
    question: 'How can I schedule an in-person site visit?',
    answer: 'You can easily click “Schedule Visit” on any property card or use our quick consultation scheduler. We organize executive chauffeured site runs and private drone mappings of plots, coordinating with your schedule for a confidential and uninterrupted inspection.'
  },
  {
    id: 'faq-4',
    question: 'Do you assist with high-yield commercial investment properties?',
    answer: 'Yes. We curate and owner-publish AAA-grade commercial assets with pre-negotiated, high-yield tenant leases in BKC, Electronic City, and Gurugram, offering stable monthly cash flow yield profiles ranging from 8% to 11% pre-tax.'
  }
];

export const GALLERY_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    category: 'Interior Photos',
    title: 'Elysian High Living Room'
  },
  {
    url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    category: 'Interior Photos',
    title: 'Premium Culinary Suite'
  },
  {
    url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
    category: 'Premium Villas',
    title: 'Master Obsidian Bedroom'
  },
  {
    url: 'https://images.unsplash.com/photo-1552321554-5fecd8c78500?auto=format&fit=crop&w=800&q=80',
    category: 'Premium Villas',
    title: 'Minimalist Rain Bathroom Spa'
  },
  {
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    category: 'Commercial Spaces',
    title: 'Sleek Corporate Board Hub'
  },
  {
    url: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80',
    category: 'Luxury Apartments',
    title: 'Double-Height Glass Lounge'
  }
];
