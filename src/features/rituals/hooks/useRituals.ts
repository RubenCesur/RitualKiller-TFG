import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ritualService } from '@/services/api/ritualService';
import { Ritual, RitualLog } from '@/types';
import { useRitualStore } from '../stores/useRitualStore';
import { useEffect } from 'react';

export const useRituals = (userId: string | undefined) => {
  const queryClient = useQueryClient();
  const { setRituals, setLogs } = useRitualStore();

  // Consulta para obtener los rituales del usuario
  const ritualsQuery = useQuery({
    queryKey: ['rituals', userId],
    queryFn: () => ritualService.getRituals(userId!),
    enabled: !!userId,
  });

  // Consulta para obtener los logs de rituales del usuario
  const logsQuery = useQuery({
    queryKey: ['logs', userId],
    queryFn: () => ritualService.getLogs(userId!),
    enabled: !!userId,
  });

  // Sincroniza los rituales con el store global
  useEffect(() => {
    if (ritualsQuery.data) {
      setRituals(ritualsQuery.data);
    }
  }, [ritualsQuery.data, setRituals]);

  // Sincroniza los logs con el store global
  useEffect(() => {
    if (logsQuery.data) {
      setLogs(logsQuery.data);
    }
  }, [logsQuery.data, setLogs]);

  // Mutación para crear un ritual; al realizarse, refresca la lista de rituales
  const createRitualMutation = useMutation({
    mutationFn: ritualService.createRitual,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rituals', userId] });
    },
  });

  // Mutación para eliminar un ritual; al realizarse, refresca la lista de rituales
  const deleteRitualMutation = useMutation({
    mutationFn: ritualService.deleteRitual,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rituals', userId] });
    },
  });

  // Mutación para registrar un ritual realizado; al realizarse, refresca los logs
  const logRitualMutation = useMutation({
    mutationFn: ritualService.logRitual,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['logs', userId] });
    },
  });

  return {
    rituals: ritualsQuery.data || [],
    logs: logsQuery.data || [],
    isLoading: ritualsQuery.isLoading || logsQuery.isLoading,
    createRitual: createRitualMutation.mutateAsync,
    deleteRitual: deleteRitualMutation.mutateAsync,
    logRitual: logRitualMutation.mutateAsync,
  };
};
