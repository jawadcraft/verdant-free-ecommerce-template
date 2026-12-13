import { imageGeneration } from '../../config/imageGeneration';

export interface ImageGenerationRequest {
  prompt: string;
  /** Suggested file name or remote path; the server decides the final URL. */
  path?: string;
  aspectRatio?: string;
  model?: string;
}

export interface ImageGenerationResult {
  ok: boolean;
  imageUrl?: string;
  error?: string;
}

/**
 * Frontend client for a server-side image generation endpoint.
 *
 * SECURITY: the OpenRouter API key must never reach the browser. This service
 * only talks to an endpoint you deploy yourself (for example a Vercel function
 * or Express route) that reads OPENROUTER_API_KEY from the server environment
 * and forwards the request to OpenRouter.
 *
 * When no endpoint is configured (as in this demo build), the call resolves to
 * a clear failure instead of pretending an image was generated.
 */
export const generateBotanicalImage = async (
  request: ImageGenerationRequest,
): Promise<ImageGenerationResult> => {
  const endpoint = import.meta.env.VITE_IMAGE_API_ENDPOINT as string | undefined;

  if (!endpoint) {
    return {
      ok: false,
      error:
        'Image generation is not configured in this build. Set VITE_IMAGE_API_ENDPOINT to a server route that holds the OpenRouter key, then retry.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: request.prompt,
        path: request.path,
        aspectRatio: request.aspectRatio ?? imageGeneration.defaultAspectRatio,
        model: request.model ?? imageGeneration.modelId,
      }),
    });

    if (!response.ok) {
      return { ok: false, error: `Image service responded ${response.status}. Try again shortly.` };
    }

    const data = (await response.json()) as { url?: string };
    if (!data.url) return { ok: false, error: 'The image service returned no image URL.' };
    return { ok: true, imageUrl: data.url };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? `Could not reach the image service: ${error.message}` : 'Unknown image generation error.',
    };
  }
};

/** Retry wrapper for transient failures. */
export const generateWithRetry = async (
  request: ImageGenerationRequest,
  attempts = 3,
): Promise<ImageGenerationResult> => {
  let last: ImageGenerationResult = { ok: false, error: 'No attempt made.' };
  for (let i = 0; i < attempts; i += 1) {
    last = await generateBotanicalImage(request);
    if (last.ok) return last;
    await new Promise((resolve) => setTimeout(resolve, 500 * (i + 1)));
  }
  return last;
};
