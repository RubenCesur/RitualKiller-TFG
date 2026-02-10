import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

// Componente de límite de error (Error Boundary) para capturar errores en la UI
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  // Actualiza el estado cuando ocurre un error en el árbol de componentes hijos
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  // Para registrar información del error, útil para debugging
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary capturó un error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // Si se proporciona un componente fallback, lo muestra
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-ritual-black flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-red-500/30 rounded-xl p-8 max-w-md w-full">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="text-red-500" size={24} />
              <h2 className="text-xl font-bold text-white">Algo salió mal</h2>
            </div>
            <p className="text-zinc-400 mb-4">
              {this.state.error?.message || "Ha ocurrido un error inesperado"}
            </p>
            <button
              onClick={() => {
                // Restablece el estado y recarga la página
                this.setState({ hasError: false, error: null });
                window.location.reload();
              }}
              className="w-full bg-ritual-accent text-black font-bold py-2 px-4 rounded-lg hover:bg-emerald-400 transition-colors"
            >
              Recargar página
            </button>
          </div>
        </div>
      );
    }

    // Renderiza los hijos si no hay error
    return this.props.children;
  }
}
