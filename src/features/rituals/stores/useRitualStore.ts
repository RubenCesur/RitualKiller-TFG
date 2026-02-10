import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Ritual, RitualLog } from '../../../types';

// Estado global para manejo de rituales y logs
interface RitualState {
  rituals: Ritual[];
  logs: RitualLog[];
  setRituals: (rituals: Ritual[] | ((prev: Ritual[]) => Ritual[])) => void;
  setLogs: (logs: RitualLog[] | ((prev: RitualLog[]) => RitualLog[])) => void;
  resetRituals: () => void;
}

// Store persistente de rituals y logs
export const useRitualStore = create<RitualState>()(
  persist(
    (set) => ({
      rituals: [],
      logs: [],
      // Permite establecer el estado de los rituals, acepta array o función updater
      setRituals: (rituals) => 
        set((state) => ({ 
          rituals: typeof rituals === 'function' ? rituals(state.rituals) : rituals 
        })),
      // Permite establecer el estado de los logs, acepta array o función updater
      setLogs: (logs) => 
        set((state) => ({ 
          logs: typeof logs === 'function' ? logs(state.logs) : logs 
        })),
      // Resetea rituals y logs a estado inicial vacío
      resetRituals: () => set({ rituals: [], logs: [] }),
    }),
    {
      name: 'rk_rituals_storage', // Clave de almacenamiento persistente
    }
  )
);
