import { supabase } from './client';

const BUCKET_NAME = 'designs';

/**
 * Upload a file to Supabase Storage
 * @param file - The file to upload
 * @param folder - Optional folder path (e.g., 'designs', 'thumbnails')
 * @returns The public URL of the uploaded file
 */
export async function uploadFile(
  file: File,
  folder: string = 'designs'
): Promise<{ url: string; path: string } | null> {
  try {
    // Generate unique filename
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    // Upload file to Supabase Storage
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      console.error('Error uploading file:', error);
      return null;
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(filePath);

    return {
      url: publicUrl,
      path: filePath,
    };
  } catch (error) {
    console.error('Error in uploadFile:', error);
    return null;
  }
}

/**
 * Delete a file from Supabase Storage
 * @param filePath - The path of the file to delete
 * @returns True if successful, false otherwise
 */
export async function deleteFile(filePath: string): Promise<boolean> {
  try {
    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .remove([filePath]);

    if (error) {
      console.error('Error deleting file:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error in deleteFile:', error);
    return false;
  }
}

/**
 * Upload file to local storage (fallback when Supabase is not available)
 * This creates a base64 data URL that persists
 */
export function uploadFileLocally(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      // Convert file to base64 data URL
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64data = reader.result as string;

        // Return the base64 data URL directly
        // This is persistent and works across page reloads
        resolve(base64data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Smart upload function that tries Supabase first, falls back to local storage
 */
export async function smartUpload(file: File): Promise<string | null> {
  // Validate file
  if (!file) {
    console.error('No file provided');
    return null;
  }

  // Validate file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    console.error('Invalid file type. Please upload an image file.');
    return null;
  }

  // Validate file size (max 5MB)
  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    console.error('File too large. Maximum size is 5MB.');
    return null;
  }

  // Try Supabase upload first
  try {
    const result = await uploadFile(file);
    if (result) {
      return result.url;
    }
  } catch (error) {
    console.warn('Supabase upload failed, falling back to local storage:', error);
  }

  // Fallback to local storage
  try {
    const localUrl = await uploadFileLocally(file);
    return localUrl;
  } catch (error) {
    console.error('Local upload failed:', error);
    return null;
  }
}

/**
 * Create a thumbnail from an image file
 */
export async function createThumbnail(file: File, maxWidth: number = 400): Promise<File | null> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
          resolve(null);
          return;
        }

        // Calculate new dimensions
        const ratio = maxWidth / img.width;
        canvas.width = maxWidth;
        canvas.height = img.height * ratio;

        // Draw resized image
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Convert to blob
        canvas.toBlob((blob) => {
          if (blob) {
            const thumbnailFile = new File([blob], `thumb_${file.name}`, {
              type: file.type,
            });
            resolve(thumbnailFile);
          } else {
            resolve(null);
          }
        }, file.type);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}

