'use client';

import { FallbackImage } from './fallback-image';

export function PrintingBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Background Image - Design Showcase */}
      <div className="absolute inset-0">
        <FallbackImage
          src="/images/background-hero.jpg"
          fallbackSrc="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1920"
          alt="Design Showcase Background"
          fill
          className="object-cover opacity-10"
          priority
        />
      </div>

      {/* Base Gradient - Printing Environment Colors */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100/95 via-gray-100/95 to-zinc-200/95" />
      
      {/* CMYK Color Blobs - Representing Printing Inks */}
      <div className="absolute inset-0 opacity-20">
        {/* Cyan */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        
        {/* Magenta (Rose) */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        
        {/* Yellow */}
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
        
        {/* Key (Black) */}
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-gray-700 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-3000" />
      </div>
      
      {/* Subtle Halftone Pattern - Classic Printing Effect */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="halftone" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="2" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#halftone)" />
        </svg>
      </div>
      
      {/* Diagonal Lines - Print Registration Marks Inspired */}
      <div 
        className="absolute inset-0 opacity-5" 
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(0,0,0,0.03) 10px,
            rgba(0,0,0,0.03) 20px
          )`
        }} 
      />
      
      {/* Subtle Grid - Print Layout Grid */}
      <div 
        className="absolute inset-0 opacity-3"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
    </div>
  );
}

