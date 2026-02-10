import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from './useAuthStore';

describe('useAuthStore', () => {
  beforeEach(() => {
    // Reinicia el estado antes de cada test para evitar contaminación entre pruebas
    useAuthStore.setState({ user: null, loading: true });
  });

  it('debe inicializar con usuario null y loading en true', () => {
    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.loading).toBe(true);
  });

  it('debe asignar un usuario y actualizar el estado', () => {
    const mockUser = {
      id: '123',
      username: 'testuser',
      essence: 100,
      rank: 'Iniciado',
      inventory: [],
      created_at: new Date().toISOString(),
    };

    useAuthStore.getState().setUser(mockUser);

    const state = useAuthStore.getState();
    expect(state.user).toEqual(mockUser); // Se verifica que el usuario se haya guardado correctamente
  });

  it('debe cambiar el loading state', () => {
    useAuthStore.getState().setLoading(false);
    expect(useAuthStore.getState().loading).toBe(false);
  });
});
