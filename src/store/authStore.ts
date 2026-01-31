import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Member } from '../types';

interface AuthState {
    user: Member | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (user: Member, token: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            login: (user, token) => set({ user, token, isAuthenticated: true }),
            logout: () => set({ user: null, token: null, isAuthenticated: false }),
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
        }
    )
);
