'use client';

import { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  variant?: 'default' | 'jobs' | 'designs' | 'customers' | 'admin' | 'reports' | 'transactions';
}

/**
 * Page container with beautiful background variants
 * Each page type gets a unique color scheme and pattern
 */
export function PageContainer({ children, variant = 'default' }: PageContainerProps) {
  // Define color schemes for different page types
  const variants = {
    default: {
      gradient: 'from-slate-50 via-gray-50 to-zinc-50',
      blob1: 'bg-blue-200',
      blob2: 'bg-purple-200',
      blob3: 'bg-pink-200',
    },
    jobs: {
      gradient: 'from-blue-50 via-indigo-50 to-purple-50',
      blob1: 'bg-blue-300',
      blob2: 'bg-indigo-300',
      blob3: 'bg-purple-300',
    },
    designs: {
      gradient: 'from-purple-50 via-pink-50 to-rose-50',
      blob1: 'bg-purple-300',
      blob2: 'bg-pink-300',
      blob3: 'bg-rose-300',
    },
    customers: {
      gradient: 'from-emerald-50 via-teal-50 to-cyan-50',
      blob1: 'bg-emerald-300',
      blob2: 'bg-teal-300',
      blob3: 'bg-cyan-300',
    },
    admin: {
      gradient: 'from-orange-50 via-amber-50 to-yellow-50',
      blob1: 'bg-orange-300',
      blob2: 'bg-amber-300',
      blob3: 'bg-yellow-300',
    },
    reports: {
      gradient: 'from-violet-50 via-fuchsia-50 to-pink-50',
      blob1: 'bg-violet-300',
      blob2: 'bg-fuchsia-300',
      blob3: 'bg-pink-300',
    },
    transactions: {
      gradient: 'from-green-50 via-lime-50 to-emerald-50',
      blob1: 'bg-green-300',
      blob2: 'bg-lime-300',
      blob3: 'bg-emerald-300',
    },
  };

  const colors = variants[variant];

  return (
    <div className="relative min-h-[calc(100vh-8rem)]">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {/* Base Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient}`} />
        
        {/* Animated Blobs */}
        <div className="absolute inset-0 opacity-30">
          <div className={`absolute top-0 left-0 w-96 h-96 ${colors.blob1} rounded-full mix-blend-multiply filter blur-3xl animate-blob`} />
          <div className={`absolute top-0 right-0 w-96 h-96 ${colors.blob2} rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000`} />
          <div className={`absolute bottom-0 left-1/2 w-96 h-96 ${colors.blob3} rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000`} />
        </div>
        
        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
        
        {/* Diagonal Lines */}
        <div 
          className="absolute inset-0 opacity-5" 
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(0,0,0,0.02) 10px,
              rgba(0,0,0,0.02) 20px
            )`
          }} 
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

