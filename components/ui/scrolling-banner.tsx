'use client';

import { FallbackImage } from './fallback-image';

interface BannerImage {
  src: string;
  fallbackSrc?: string;
  alt: string;
}

interface ScrollingBannerProps {
  images: BannerImage[];
  speed?: 'slow' | 'medium' | 'fast';
  direction?: 'left' | 'right';
  height?: string;
  pauseOnHover?: boolean;
}

export function ScrollingBanner({
  images,
  speed = 'medium',
  direction = 'left',
  height = 'h-32',
  pauseOnHover = true,
}: ScrollingBannerProps) {
  // Duplicate images for seamless loop
  const duplicatedImages = [...images, ...images];

  // Speed mapping
  const speedMap = {
    slow: '60s',
    medium: '40s',
    fast: '20s',
  };

  const animationDuration = speedMap[speed];
  const animationDirection = direction === 'left' ? 'scroll-left' : 'scroll-right';

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="relative overflow-hidden bg-white/50 backdrop-blur-sm rounded-lg shadow-md">
      <div
        className={`flex ${height} ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`}
        style={{
          animation: `${animationDirection} ${animationDuration} linear infinite`,
        }}
      >
        {duplicatedImages.map((image, index) => (
          <div
            key={index}
            className="flex-shrink-0 px-4 flex items-center justify-center"
            style={{ width: '300px' }}
          >
            <div className="relative w-full h-full p-2">
              <FallbackImage
                src={image.src}
                fallbackSrc={image.fallbackSrc || image.src}
                alt={image.alt}
                fill
                className="object-contain rounded-lg"
              />
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

