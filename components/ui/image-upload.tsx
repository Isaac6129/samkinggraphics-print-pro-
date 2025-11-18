'use client';

import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { SmartImage } from './smart-image';
import { smartUpload, createThumbnail } from '@/lib/supabase/storage';
import { toast } from './toaster';

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  onThumbnailChange?: (url: string) => void;
  label?: string;
  className?: string;
}

export function ImageUpload({
  value,
  onChange,
  onThumbnailChange,
  label = 'Upload Image',
  className = '',
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | undefined>(value);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      toast('Please upload a valid image file (JPEG, PNG, GIF, or WebP)', 'error');
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      toast('File size must be less than 5MB', 'error');
      return;
    }

    setIsUploading(true);

    try {
      // Create preview
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);

      // Upload main image
      const imageUrl = await smartUpload(file);
      
      if (!imageUrl) {
        toast('Failed to upload image', 'error');
        setPreview(undefined);
        return;
      }

      onChange(imageUrl);

      // Create and upload thumbnail if callback provided
      if (onThumbnailChange) {
        const thumbnailFile = await createThumbnail(file, 400);
        if (thumbnailFile) {
          const thumbnailUrl = await smartUpload(thumbnailFile);
          if (thumbnailUrl) {
            onThumbnailChange(thumbnailUrl);
          }
        }
      }

      toast('Image uploaded successfully!', 'success');
    } catch (error) {
      console.error('Error uploading image:', error);
      toast('Failed to upload image', 'error');
      setPreview(undefined);
    } finally {
      setIsUploading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemove = () => {
    setPreview(undefined);
    onChange('');
    if (onThumbnailChange) {
      onThumbnailChange('');
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={className}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        disabled={isUploading}
      />

      {preview || value ? (
        <div className="relative">
          <div className="relative w-full h-64 bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-300">
            <SmartImage
              src={preview || value || ''}
              alt="Preview"
              fill
              className="object-contain"
            />
          </div>
          <button
            type="button"
            onClick={handleRemove}
            disabled={isUploading}
            className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleClick}
            disabled={isUploading}
            className="absolute bottom-2 right-2 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition disabled:opacity-50 flex items-center gap-2"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                Change
              </>
            )}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          disabled={isUploading}
          className="w-full h-64 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 transition flex flex-col items-center justify-center gap-3 bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
              <p className="text-sm text-gray-600">Uploading...</p>
            </>
          ) : (
            <>
              <ImageIcon className="w-12 h-12 text-gray-400" />
              <div className="text-center">
                <p className="text-sm font-medium text-gray-700">{label}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Click to browse or drag and drop
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  PNG, JPG, GIF or WebP (max 5MB)
                </p>
              </div>
            </>
          )}
        </button>
      )}
    </div>
  );
}

