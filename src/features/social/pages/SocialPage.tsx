import React, { lazy, Suspense } from "react";
import Loading from "@/components/animations/Loading";

// Carga diferida para el componente principal de social; mejora el rendimiento
const EnhancedSocial = lazy(() => import("@/components/social/EnhancedSocial"));

const SocialPage = () => {
  return (
    <div className="max-w-2xl mx-auto">
      {/* Suspense muestra la animación de carga mientras se descarga el componente */}
      <Suspense fallback={<Loading />}>
        <EnhancedSocial />
      </Suspense>
    </div>
  );
};

export default SocialPage;
