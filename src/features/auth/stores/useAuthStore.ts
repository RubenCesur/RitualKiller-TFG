import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../../../types';

// Estado global de autenticación del usuario
interface AuthState {
  user: User | null; // Usuario autenticado, null si no hay sesión
  loading: boolean; // Indica si se está realizando una operación de autenticación
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: true,
      setUser: (user) => set({ user }),
      setLoading: (loading) => set({ loading }),
    }),
    {
      name: 'rk_auth_storage',
      // Solo persistimos el usuario, nunca el estado de loading
      partialize: (state) => ({ user: state.user }),
    }
  )
);
