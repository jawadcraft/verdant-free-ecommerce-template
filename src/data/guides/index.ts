import type { PlantCareGuide } from '../../types';
import { essentialGuides } from './essentials';
import { practiceGuides } from './practice';

export const seedGuides: PlantCareGuide[] = [...essentialGuides, ...practiceGuides];

export const guideBySlug = (slug: string, guides: PlantCareGuide[] = seedGuides) =>
  guides.find((g) => g.slug === slug);

export const guideTopics = ['All', 'Beginner', 'Watering', 'Light', 'Soil', 'Seasonal', 'Pests', 'Species', 'Space'] as const;
