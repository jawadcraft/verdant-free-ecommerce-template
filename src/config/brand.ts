/* Brand identity. Every value here is editable without touching components. */

export const brand = {
  name: 'VERDANT',
  suffix: 'The Living Collection',
  monogram: 'V',
  tagline: 'Living plants, considered objects, and honest care.',
  shortDescription:
    'A plant nursery for people who want their spaces to feel alive. Indoor and outdoor plants, pots, tools and care essentials.',
  email: 'hello@verdant.example',
  supportEmail: 'care@verdant.example',
  phone: '+92 300 000 0000',
  whatsapp: '+92 300 000 0000',
  address: 'Nursery & Studio, Islamabad, Pakistan',
  city: 'Islamabad',
  country: 'Pakistan',
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    pinterest: 'https://pinterest.com/',
  },
  hours: [
    { day: 'Monday – Friday', value: '9:00 – 18:00' },
    { day: 'Saturday', value: '10:00 – 16:00' },
    { day: 'Sunday', value: 'Closed' },
  ],
} as const;

export type Brand = typeof brand;
