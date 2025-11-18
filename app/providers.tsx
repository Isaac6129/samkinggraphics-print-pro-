'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/lib/store/app-store';
import { syncService } from '@/lib/sync/sync-service';
import { db } from '@/lib/db/schema';

export function Providers({ children }: { children: React.ReactNode }) {
  const { setOnlineStatus, setSyncStatus, setLastSyncTime, setPendingSyncCount } = useAppStore();

  useEffect(() => {
    // Initialize online/offline listeners
    const handleOnline = () => {
      setOnlineStatus(true);
      syncService.syncAll();
    };

    const handleOffline = () => {
      setOnlineStatus(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Set initial online status
    setOnlineStatus(navigator.onLine);

    // Start auto-sync
    syncService.startAutoSync();

    // Update pending sync count periodically
    const updatePendingCount = async () => {
      const count = await db.syncQueue.count();
      setPendingSyncCount(count);
    };

    updatePendingCount();
    const interval = setInterval(updatePendingCount, 5000);

    // Register service worker
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('Service Worker registered:', registration);
        })
        .catch((error) => {
          console.error('Service Worker registration failed:', error);
        });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      syncService.stopAutoSync();
      clearInterval(interval);
    };
  }, [setOnlineStatus, setSyncStatus, setLastSyncTime, setPendingSyncCount]);

  return <>{children}</>;
}

