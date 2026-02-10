import React from "react";
import { motion } from "framer-motion";

// Componente para animar la entrada de su contenido al hacer scroll
const ScrollIn = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      // Estado inicial: oculto y levemente desplazado hacia abajo
      initial={{ opacity: 0, y: 20 }}
      // Estado final: visible y en posición original
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollIn;
