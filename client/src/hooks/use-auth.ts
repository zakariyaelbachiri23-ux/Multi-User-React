import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@shared/schema';

interface AuthState {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

// Simple client-side auth state management
// In a real app, this would be handled by HTTP-only cookies and a /me endpoint
export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'fleet-auth-storage',
    }
  )
);
