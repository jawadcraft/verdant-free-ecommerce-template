import type { Category } from '../types';

export const categories: Category[] = [
  {
    slug: 'indoor-plants',
    name: 'Indoor Plants',
    shortName: 'Indoor',
    tagline: 'Green for the rooms you live in',
    description:
      'Foliage chosen for real homes: tolerant of filtered light, honest about their needs, and beautiful at every scale. From trailing pothos on a shelf to a fiddle-leaf fig that owns the corner.',
    image: '/images/categories/indoor-plants.webp',
    seoTitle: 'Indoor Plants in Pakistan | VERDANT',
    seoDescription:
      'Shop indoor houseplants chosen for Pakistani homes: monstera, pothos, snake plant, peace lily and more, with care guidance from VERDANT.',
  },
  {
    slug: 'outdoor-plants',
    name: 'Outdoor Plants',
    shortName: 'Outdoor',
    tagline: 'Terraces, courtyards and garden beds',
    description:
      'Sun-loving shrubs, ornamentals and structural greenery for balconies, lawns and courtyard gardens. Selected for heat tolerance and everyday resilience.',
    image: '/images/categories/outdoor-plants.webp',
    seoTitle: 'Outdoor Plants & Garden Shrubs | VERDANT',
    seoDescription:
      'Browse outdoor plants, shrubs and ornamental greenery for Pakistani gardens, courtyards and balconies, with seasonal care notes.',
  },
  {
    slug: 'flowering-plants',
    name: 'Flowering Plants',
    shortName: 'Flowering',
    tagline: 'Colour with a season to it',
    description:
      'Roses, jasmine, bougainvillea and companions that bring fragrance and colour to a space. Each listing notes when to expect blooms and what they need to return.',
    image: '/images/categories/flowering-plants.webp',
    seoTitle: 'Flowering Plants, Roses & Jasmine | VERDANT',
    seoDescription:
      'Shop flowering plants including garden roses, jasmine, bougainvillea and hibiscus, with bloom seasons and care notes.',
  },
  {
    slug: 'succulents-cacti',
    name: 'Succulents & Cacti',
    shortName: 'Succulents',
    tagline: 'Small forms, strong character',
    description:
      'Rosette succulents, desert cacti and compact specimens for bright sills and desktops. Low water, high presence, and a pot for every one.',
    image: '/images/categories/succulents-cacti.webp',
    seoTitle: 'Succulents & Cacti | VERDANT',
    seoDescription:
      'Discover succulents and cacti for bright indoor light, with watering guidance and pet-safety notes where verified.',
  },
  {
    slug: 'pots-planters',
    name: 'Pots & Planters',
    shortName: 'Pots',
    tagline: 'Homes for the collection',
    description:
      'Unglazed terracotta, matte ceramics, woven baskets and architectural planters. Chosen for drainage, proportion and the way they age.',
    image: '/images/categories/pots-planters.webp',
    seoTitle: 'Plant Pots & Planters | VERDANT',
    seoDescription:
      'Shop ceramic, terracotta and woven planters with drainage options, sizing guidance and indoor-outdoor suitability.',
  },
  {
    slug: 'gardening-supplies',
    name: 'Gardening Supplies',
    shortName: 'Supplies',
    tagline: 'Tools worth keeping',
    description:
      'Pruners, trowels, soil, misters and the quiet essentials that make looking after a garden easier. Durable materials, considered details.',
    image: '/images/categories/gardening-supplies.webp',
    seoTitle: 'Gardening Tools & Supplies | VERDANT',
    seoDescription:
      'Shop gardening supplies: pruners, trowels, potting mix, watering cans and accessories for indoor and outdoor plants.',
  },
  {
    slug: 'plant-care',
    name: 'Plant Care Products',
    shortName: 'Plant Care',
    tagline: 'A little support, well made',
    description:
      'Fertiliser, plant food, leaf care and pest-support essentials, with plain-language directions so you use the right amount, at the right time.',
    image: '/images/categories/plant-care.webp',
    seoTitle: 'Plant Care Products & Fertiliser | VERDANT',
    seoDescription:
      'Plant care essentials: balanced fertilisers, leaf wipes, misters and potting amendments with clear usage guidance.',
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
