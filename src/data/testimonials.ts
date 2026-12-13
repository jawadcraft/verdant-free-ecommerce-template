export interface Testimonial {
  id: string;
  name: string;
  city: string;
  quote: string;
  rating: number;
  product: string;
  initials: string;
}

/* Demo customer notes for the storefront demonstration. First names only; no real people. */
export const testimonials: Testimonial[] = [
  {
    id: 't-1',
    name: 'Ayesha',
    city: 'Islamabad',
    quote:
      'My monstera arrived in better condition than the one I bought in person. The care card is a nice touch and the packing held up beautifully.',
    rating: 5,
    product: 'Monstera Deliciosa',
    initials: 'AY',
  },
  {
    id: 't-2',
    name: 'Hassan',
    city: 'Lahore',
    quote:
      'The terracotta pots are genuinely good quality. I ordered three, and the sizing notes on the product page were accurate.',
    rating: 5,
    product: 'Organic Terracotta Pot',
    initials: 'HS',
  },
  {
    id: 't-3',
    name: 'Zainab',
    city: 'Karachi',
    quote:
      'I appreciated that the snake plant listing said exactly how often to water it. Six weeks in, it is still thriving on my desk.',
    rating: 5,
    product: 'Snake Plant',
    initials: 'ZN',
  },
  {
    id: 't-4',
    name: 'Omar',
    city: 'Rawalpindi',
    quote:
      'The moisture meter has saved at least two of my plants. Simple, no app, works exactly as described.',
    rating: 4,
    product: 'Soil Moisture Meter',
    initials: 'OM',
  },
];
