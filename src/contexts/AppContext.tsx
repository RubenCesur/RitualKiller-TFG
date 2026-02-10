import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Ritual, RitualLog } from '../types';
import { useAuth } from '../hooks/useAuth';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  rituals: Ritual[];
  setRituals: (rituals: Ritual[] | ((prev: Ritual[]) => Ritual[])) => void;
  logs: RitualLog[];
  setLogs: (logs: RitualLog[] | ((prev: RitualLog[]) => RitualLog[])) => void;
  loading: boolean;
  logout: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const { user: authUser, loading: authLoading } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [rituals, setRituals] = useState<Ritual[]>([]);
  const [logs, setLogs] = useState<RitualLog[]>([]);
  const [loading, setLoading] = useState(true);

  // Sincroniza el usuario autenticado con el estado local
  useEffect(() => {
    if (authUser && !user) {
      const storedUser = localStorage.getItem("rk_user");
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error("Error al analizar el usuario guardado:", error);
          // Si hay error, crea estructura de usuario base
          setUser({
            id: authUser.id,
            username: authUser.email?.split("@")[0] || "Desconocido",
            essence: 0,
            rank: "Iniciado",
            inventory: [],
            created_at: new Date().toISOString(),
          });
        }
      } else {
        // Si no existe usuario en localStorage, crea uno por defecto.
        const isAdminUser =
          authUser.id === 'admin-user-id-12345' ||
          authUser.user_metadata?.isAdmin === true;

        setUser({
          id: authUser.id,
          username:
            authUser.user_metadata?.username ||
            authUser.email?.split("@")[0] ||
            "Desconocido",
          essence: isAdminUser ? 10000 : 0,
          rank: isAdminUser ? "Semidiós" : "Iniciado",
          inventory: isAdminUser ? ['admin-badge'] : [],
          created_at: new Date().toISOString(),
          isAdmin: isAdminUser,
        });
      }
    }
    // Cuando la autenticación ya terminó, desactiva loading
    if (!authLoading) {
      setLoading(false);
    }
  }, [authUser, authLoading, user]);

  useEffect(() => {
    // Inicializa rituales y logs desde localStorage al cargar la app
    try {
      const storedRituals = localStorage.getItem("rk_rituals");
      const storedLogs = localStorage.getItem("rk_logs");

      if (storedRituals) {
        const parsed = JSON.parse(storedRituals);
        if (Array.isArray(parsed)) {
          setRituals(parsed);
        }
      }
      if (storedLogs) {
        const parsed = JSON.parse(storedLogs);
        if (Array.isArray(parsed)) {
          setLogs(parsed);
        }
      }
    } catch (error) {
      console.error("Error al cargar datos desde localStorage:", error);
    }
  }, []);

  // Guarda usuario en localStorage al cambiar
  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem("rk_user", JSON.stringify(user));
      } catch (error) {
        console.error("Error al guardar usuario en localStorage:", error);
      }
    }
  }, [user]);

  // Guarda rituales en localStorage al cambiar
  useEffect(() => {
    try {
      localStorage.setItem("rk_rituals", JSON.stringify(rituals));
    } catch (error) {
      console.error("Error al guardar rituales en localStorage:", error);
    }
  }, [rituals]);

  // Guarda logs en localStorage al cambiar
  useEffect(() => {
    try {
      localStorage.setItem("rk_logs", JSON.stringify(logs));
    } catch (error) {
      console.error("Error al guardar logs en localStorage:", error);
    }
  }, [logs]);

  // Cierra sesión y limpia datos locales y en Supabase
  const logout = async () => {
    setUser(null);
    setRituals([]);
    setLogs([]);
    localStorage.removeItem("rk_user");
    localStorage.removeItem("rk_rituals");
    localStorage.removeItem("rk_logs");
    try {
      const { supabase } = await import("../lib/supabase");
      await supabase.auth.signOut();
    } catch (error) {
      console.error("Error cerrando sesión:", error);
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        rituals,
        setRituals,
        logs,
        setLogs,
        loading,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
