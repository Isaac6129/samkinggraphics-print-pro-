import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  isOnline: boolean;
  isSyncing: boolean;
  lastSyncTime: Date | null;
  pendingSyncCount: number;
  setOnlineStatus: (status: boolean) => void;
  setSyncStatus: (syncing: boolean) => void;
  setLastSyncTime: (time: Date) => void;
  setPendingSyncCount: (count: number) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
      isSyncing: false,
      lastSyncTime: null,
      pendingSyncCount: 0,
      setOnlineStatus: (status) => set({ isOnline: status }),
      setSyncStatus: (syncing) => set({ isSyncing: syncing }),
      setLastSyncTime: (time) => set({ lastSyncTime: time }),
      setPendingSyncCount: (count) => set({ pendingSyncCount: count }),
    }),
    {
      name: 'app-storage',
    }
  )
);

interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'staff' | 'customer';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'auth-storage',
    }
  )
);

