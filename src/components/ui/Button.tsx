import React from "react";
import { motion } from "framer-motion";

// Props del botón, incluyendo opciones de variante y clases personalizadas
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
}

export const Button = ({
  children,
  onClick,
  variant = "primary",
  className = "",
}: ButtonProps) => {
  // Clases de estilo para cada variante
  const variants = {
    primary:
      "bg-transparent border border-ritual-accent text-ritual-accent hover:text-black",
    ghost:
      "bg-transparent border border-zinc-800 text-zinc-500 hover:border-white hover:text-white",
  };
  const baseStyles = "px-4 py-2 rounded-lg";
  return (
    <motion.button
      whileHover={{ scale: 1.05 }} // Animación al pasar el mouse
      whileTap={{ scale: 0.95 }}   // Animación al hacer clic
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {/* Fondo animado activado al hacer hover (group-hover requiere que el contenedor tenga la clase group) */}
      <span className="absolute inset-0 w-0 bg-ritual-accent transition-all duration-500 group-hover:w-full -z-10"></span>
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default Button;
