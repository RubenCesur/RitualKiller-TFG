import { User, Ritual, RitualLog } from '../types';

// Interfaz para representar la estructura de los datos de exportación
export interface ExportData {
  version: string;
  exportDate: string;
  user: User;
  rituals: Ritual[];
  logs: RitualLog[];
}

// Genera un string JSON con los datos de exportación
export const exportData = (user: User, rituals: Ritual[], logs: RitualLog[]): string => {
  const data: ExportData = {
    version: '1.0.0',
    exportDate: new Date().toISOString(),
    user,
    rituals,
    logs,
  };

  return JSON.stringify(data, null, 2);
};

export const exportToCSV = (rituals: Ritual[], logs: RitualLog[]): string => {
  const headers = ['Fecha', 'Ritual', 'Dificultad', 'Esencia Ganada'];

  const rows = logs.map(log => {
    // Se busca el ritual asociado al log por ID, si no existe se marca como desconocido
    const ritual = rituals.find(r => r.id === log.ritualId);
    return [
      log.date,
      ritual?.title || 'Desconocido',
      ritual?.difficulty
        ? ritual.difficulty === 'novice'
          ? 'Novato'
          : ritual.difficulty === 'adept'
            ? 'Intermedio'
            : 'Maestro'
        : 'N/A',
      log.essence_gained?.toString() || '0',
    ];
  });

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  return csvContent;
};

// Descarga un archivo en el navegador con el contenido y tipo especificados
export const downloadFile = (content: string, filename: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Importa datos en formato JSON, retorna null si hay errores
export const importData = (jsonString: string): ExportData | null => {
  try {
    const data = JSON.parse(jsonString) as ExportData;
    
    // Se valida la estructura mínima necesaria
    if (!data.user || !data.rituals || !data.logs) {
      throw new Error('Formato de datos inválido');
    }

    return data;
  } catch (error) {
    // Es importante loguear el error para diagnóstico
    console.error('Error importing data:', error);
    return null;
  }
};

// Valida que el objeto importado tenga la estructura esperada
export const validateImportData = (data: ExportData): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.user || !data.user.id) {
    errors.push('Datos de usuario inválidos');
  }

  if (!Array.isArray(data.rituals)) {
    errors.push('Los rituales deben ser un array');
  }

  if (!Array.isArray(data.logs)) {
    errors.push('Los logs deben ser un array');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
