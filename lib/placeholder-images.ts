/**
 * Placeholder images for the app
 * These will be used until you add your own images to /public/images/
 */

// Fallback URLs for carousel images
export const carouselFallbacks = [
  'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200', // Laptop with colorful screen
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200', // Business analytics
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200', // Coding workspace
];

// Fallback URLs for banner images
export const bannerFallbacks = [
  'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=400', // Laptop
  'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=400', // Office desk
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400', // Workspace
  'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400', // Laptop work
  'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', // Laptop coding
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400', // Programming
];

// Fallback URL for background
export const backgroundFallback = 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1920';

/**
 * Get image source with fallback
 * Tries to use local image first, falls back to external URL
 */
export function getImageSrc(localPath: string, fallbackUrl: string): string {
  // In production, you might want to check if the local image exists
  // For now, we'll use the local path and let Next.js handle the error
  return localPath;
}

/**
 * Check if local images exist
 * This is a client-side check
 */
export async function checkImageExists(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
}

