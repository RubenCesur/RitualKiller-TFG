import React, { lazy } from "react";
import { createHashRouter, RouterProvider, Navigate } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";
import "./styles/main.css";
import { useAuthStore } from "./features/auth/stores/useAuthStore";


// Carga perezosa de las rutas principales
const LandingPage = lazy(() => import("./features/auth/pages/LandingPage"));
const LoginPage = lazy(() => import("./features/auth/pages/LoginPage"));

// Loader que obtiene el usuario actual para rutas públicas
const authLoader = async () => {
  return useAuthStore.getState().user;
};

// Loader para proteger rutas, lanza error si el usuario no está autenticado
const protectedLoader = async () => {
  const user = useAuthStore.getState().user;
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
};

const router = createHashRouter([
  {
    path: "/",
    errorElement: (
      <ErrorBoundary>
        <div>Error al cargar la aplicación</div>
      </ErrorBoundary>
    ),
    children: [
      {
        index: true,
        loader: authLoader,
        element: <LandingPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "app",
        element: <AppLayout />,
        loader: protectedLoader,
        children: [
          {
            path: "dashboard",
            // Carga perezosa para el dashboard y su loader
            async lazy() {
              const { default: Dashboard, dashboardLoader } =
                await import("./features/dashboard/pages/DashboardPage");
              return { Component: Dashboard, loader: dashboardLoader };
            },
          },
          {
            path: "habits",
            // Carga perezosa para la página de hábitos y su loader
            async lazy() {
              const { default: HabitsPage, habitsLoader } =
                await import("./features/rituals/pages/HabitsPage");
              return { Component: HabitsPage, loader: habitsLoader };
            },
          },
          {
            path: "social",
            // Carga perezosa para la página social
            async lazy() {
              const { default: SocialPage } =
                await import("./features/social/pages/SocialPage");
              return { Component: SocialPage };
            },
          },
         /* {
            path: "productivity",
            // Carga perezosa para la página de productividad
            async lazy() {
              const { default: ProductivityPage } =
                await import("./features/productivity/pages/ProductivityPage");
              return { Component: ProductivityPage };
            },
          },
          {
            path: "achievements",
            // Carga perezosa para la página de logros
            async lazy() {
              const { default: AchievementsPage } =
                await import("./features/achievements/pages/AchievementsPage");
              return { Component: AchievementsPage };
            },
          },
          {
            path: "analytics",
            // Carga perezosa para la página de analytics
            async lazy() {
              const { default: AnalyticsPage } =
                await import("./features/analytics/pages/AnalyticsPage");
              return { Component: AnalyticsPage };
            },
          },
          {
            path: "settings",
            // Carga perezosa para la página de settings
            async lazy() {
              const { default: SettingsPage } =
                await import("./features/settings/pages/SettingsPage");
              return { Component: SettingsPage };
            },
          }, */
          {
            path: "shop",
            // Carga perezosa para la tienda
            async lazy() {
              const { default: ShopPage } =
                await import("./features/shop/pages/ShopPage");
              return { Component: ShopPage };
            },
          },
          {
            path: "",
            element: <Navigate to="dashboard" replace />,
          },
        ],
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

import { AppProvider } from "./contexts/AppContext";

// Punto de entrada de la aplicación: envuelve todo con el context y el boundary de errores
function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <RouterProvider router={router} />
      </AppProvider>
    </ErrorBoundary>
  );
}

export default App;
