'use client';

import { useState } from 'react';
import Image from 'next/image';

interface FallbackImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}

/**
 * Image component with fallback support
 * Tries to load the primary src, falls back to fallbackSrc if it fails
 */
export function FallbackImage({
  src,
  fallbackSrc,
  alt,
  fill,
  width,
  height,
  className,
  priority,
  style,
}: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [error, setError] = useState(false);

  const handleError = () => {
    if (!error && imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
      setError(true);
    }
  };

  // If it's a data URL or blob URL, use regular img tag
  const isDataUrl = imgSrc?.startsWith('data:');
  const isBlobUrl = imgSrc?.startsWith('blob:');

  if (error || isDataUrl || isBlobUrl) {
    if (fill) {
      return (
        <img
          src={imgSrc}
          alt={alt}
          className={`${className} absolute inset-0 w-full h-full`}
          style={style}
          onError={handleError}
        />
      );
    }
    return (
      <img
        src={imgSrc}
        alt={alt}
        width={width}
        height={height}
        className={className}
        style={style}
        onError={handleError}
      />
    );
  }

  // Use Next.js Image for regular URLs
  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill={fill}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      className={className}
      priority={priority}
      style={style}
      onError={handleError}
      unoptimized={process.env.NODE_ENV === 'development'}
    />
  );
}

