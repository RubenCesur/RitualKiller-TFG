import React from "react";
import { motion } from "framer-motion";

// Componente para revelar contenido con animación de aparición
export const Reveal = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      // Estado inicial: invisible, desplazado hacia abajo y con desenfoque
      initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
      // Estado final: visible, en posición original y sin desenfoque
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};
