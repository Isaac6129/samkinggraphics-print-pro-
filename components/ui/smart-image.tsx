'use client';

import Image from 'next/image';
import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}

/**
 * Smart Image component that handles both regular URLs and data URLs
 * Falls back to regular img tag for data URLs since Next.js Image doesn't support them well
 */
export function SmartImage({ 
  src, 
  alt, 
  fill, 
  width, 
  height, 
  className = '', 
  priority,
  style 
}: SmartImageProps) {
  const [error, setError] = useState(false);
  
  // Check if it's a data URL (base64)
  const isDataUrl = src?.startsWith('data:');
  
  // Check if it's a blob URL
  const isBlobUrl = src?.startsWith('blob:');

  // If error occurred or it's a data/blob URL, use regular img tag
  if (error || isDataUrl || isBlobUrl) {
    if (fill) {
      return (
        <img
          src={src}
          alt={alt}
          className={`${className} absolute inset-0 w-full h-full`}
          style={style}
          onError={() => setError(true)}
        />
      );
    }
    
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        style={style}
        onError={() => setError(true)}
      />
    );
  }

  // Use Next.js Image for regular URLs
  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      className={className}
      priority={priority}
      style={style}
      onError={() => setError(true)}
      unoptimized={process.env.NODE_ENV === 'development'}
    />
  );
}

