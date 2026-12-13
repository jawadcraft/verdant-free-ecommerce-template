import { z } from 'zod';

export const pkPhone = /^(\+92[\s-]?|0)?3\d{2}[\s-]?\d{7}$/;

const pkPhoneError = 'Use a Pakistani mobile number, e.g. 0300 1234567 or +92 300 1234567';

export const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.email('Enter a valid email address'),
  phone: z.string().regex(pkPhone, pkPhoneError),
  city: z.string().min(1, 'Choose a city'),
  area: z.string().min(2, 'Enter your area or sector'),
  street: z.string().min(4, 'Enter your street address'),
  building: z.string().optional(),
  postalCode: z.string().optional(),
  instructions: z.string().max(240, 'Keep delivery notes under 240 characters').optional(),
  shippingMethod: z.string().min(1, 'Choose a delivery method'),
  paymentMethod: z.string().min(1, 'Choose a payment method'),
  notes: z.string().max(300).optional(),
  agree: z.boolean().refine((value) => value, { message: 'Please confirm the demo order terms' }),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const addressSchema = z.object({
  label: z.string().min(1, 'Give this address a name, e.g. Home'),
  fullName: z.string().min(2, 'Enter the recipient name'),
  phone: z.string().regex(pkPhone, pkPhoneError),
  city: z.string().min(1, 'Choose a city'),
  area: z.string().min(2, 'Enter the area'),
  street: z.string().min(4, 'Enter the street address'),
  building: z.string().optional(),
  postalCode: z.string().optional(),
  instructions: z.string().optional(),
  isDefault: z.boolean().optional(),
});

export type AddressValues = z.infer<typeof addressSchema>;

export const reviewSchema = z.object({
  productId: z.string().min(1, 'Choose a product'),
  rating: z.number().min(1, 'Choose a rating').max(5),
  title: z.string().min(3, 'Add a short title'),
  body: z.string().min(10, 'Write at least a sentence about your experience'),
  author: z.string().min(2, 'Your name'),
});

export type ReviewValues = z.infer<typeof reviewSchema>;

export const loginSchema = z.object({
  email: z.email('Enter a valid email'),
  password: z.string().min(6, 'At least 6 characters'),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const contactSchema = z.object({
  name: z.string().min(2, 'Your name'),
  email: z.email('Enter a valid email'),
  subject: z.string().min(3, 'What is this about?'),
  message: z.string().min(20, 'Tell us a little more'),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const productSchema = z.object({
  name: z.string().min(3, 'Product name is required'),
  subtitle: z.string().min(3, 'Add a subtitle'),
  category: z.string().min(1, 'Choose a category'),
  productType: z.string().min(2, 'Add a product type'),
  price: z.number().min(1, 'Price must be greater than zero'),
  stock: z.number().min(0, 'Stock cannot be negative'),
  description: z.string().min(20, 'Write a meaningful description'),
  sku: z.string().min(2, 'Add a SKU'),
  status: z.enum(['active', 'draft', 'archived']),
});

export type ProductValues = z.infer<typeof productSchema>;
