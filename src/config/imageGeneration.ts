/* Image generation configuration.
   The OpenRouter key must live on a server. Never import a key into this file. */

export const imageGeneration = {
  provider: 'OpenRouter',
  modelId: 'openrouter/recraft/recraft-v4.1-flash-v2',
  baseUrl: 'https://openrouter.ai/api/v1',
  apiKeyEnvVar: 'OPENROUTER_API_KEY',
  outputDirectory: 'public/images',
  defaultAspectRatio: '4:3',
  artDirection: {
    palette: 'warm ivory backdrops, muted forest green and sage foliage, travertine and unglazed terracotta props',
    light: 'soft diffused daylight, gentle directional shadows, no harsh flash',
    mood: 'calm, premium contemporary botanical boutique, editorial still life',
    camera: 'eye-level to slight top-down product views, shallow but natural depth of field',
    avoid: 'text, watermarks, people, neon colors, plastic-looking foliage, cluttered backgrounds',
  },
} as const;
