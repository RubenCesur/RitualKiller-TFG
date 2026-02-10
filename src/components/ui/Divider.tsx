// Componente divisor decorativo con texto centralizado
export const Divider = () => (
  <div className="w-full flex items-center justify-center my-20">
    {/* Línea izquierda */}
    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
    {/* Texto central */}
    <div className="mx-4 text-zinc-800 italic font-ritual text-xs">
      MEMENTO MORI
    </div>
    {/* Línea derecha */}
    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
  </div>
);
