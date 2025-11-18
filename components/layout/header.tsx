'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Printer, Wifi, WifiOff, RefreshCw, Menu, X } from 'lucide-react';
import { useAppStore } from '@/lib/store/app-store';
import { syncService } from '@/lib/sync/sync-service';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Header() {
  const pathname = usePathname();
  const { isOnline, isSyncing, pendingSyncCount } = useAppStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSync = async () => {
    await syncService.syncAll();
  };

  const navItems = [
    { href: '/', label: 'Dashboard' },
    { href: '/jobs', label: 'Jobs' },
    { href: '/designs', label: 'Designs' },
    { href: '/customers', label: 'Customers' },
    { href: '/transactions', label: 'Transactions' },
    { href: '/reports', label: 'Reports' },
    { href: '/admin', label: 'Admin' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" onClick={() => setMobileMenuOpen(false)}>
            <Printer className="w-6 h-6 md:w-8 md:h-8 text-primary-600" />
            <span className="text-base md:text-xl font-bold text-gray-900">SamkingGraphics Print Pro</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-4 py-2 rounded-md text-sm font-medium transition',
                  pathname === item.href
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Status Indicators & Mobile Menu Button */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Sync Status */}
            {pendingSyncCount > 0 && (
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                  {pendingSyncCount} pending
                </span>
              </div>
            )}

            {/* Sync Button */}
            <button
              onClick={handleSync}
              disabled={!isOnline || isSyncing}
              className={cn(
                'p-2 rounded-md transition hidden md:block',
                isOnline && !isSyncing
                  ? 'text-gray-600 hover:bg-gray-100'
                  : 'text-gray-400 cursor-not-allowed'
              )}
              title="Sync now"
            >
              <RefreshCw className={cn('w-5 h-5', isSyncing && 'animate-spin')} />
            </button>

            {/* Online/Offline Indicator */}
            <div className="flex items-center space-x-2">
              {isOnline ? (
                <div className="flex items-center space-x-1 text-green-600">
                  <Wifi className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="text-sm font-medium hidden lg:inline">Online</span>
                </div>
              ) : (
                <div className="flex items-center space-x-1 text-red-600">
                  <WifiOff className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="text-sm font-medium hidden lg:inline">Offline</span>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100 transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-md text-base font-medium transition',
                    pathname === item.href
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  )}
                >
                  {item.label}
                </Link>
              ))}

              {/* Mobile Sync Button */}
              <button
                onClick={() => {
                  handleSync();
                  setMobileMenuOpen(false);
                }}
                disabled={!isOnline || isSyncing}
                className={cn(
                  'px-4 py-3 rounded-md text-base font-medium transition flex items-center justify-between',
                  isOnline && !isSyncing
                    ? 'text-gray-600 hover:bg-gray-100'
                    : 'text-gray-400 cursor-not-allowed'
                )}
              >
                <span>Sync Now</span>
                <RefreshCw className={cn('w-5 h-5', isSyncing && 'animate-spin')} />
              </button>

              {/* Pending Sync Count */}
              {pendingSyncCount > 0 && (
                <div className="px-4 py-2 text-sm text-gray-600">
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
                    {pendingSyncCount} pending sync
                  </span>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

