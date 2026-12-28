import { createBrowserRouter, Navigate } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProtectedRoute } from "./ProtectedRoute";
import { PermissionRoute } from "./PermissionRoute";
import { RouteError } from "./RouteError";

// Simple pages
import LoginPage from "@/features/auth/pages/LoginPage";
import DashboardPage from "@/features/dashboard/page/DashboardPage";
import UsersPage from "@/features/users/page/UsersPage";
import RolesPage from "@/features/roles/page/RolesPage";
import ProfilePage from "@/features/profile/page/ProfilePage";
import TwoFactorPage from "@/features/auth/pages/TwoFactorPage";
import ChangePasswordRequiredPage from "@/features/auth/pages/ChangePasswordRequiredPage";
import OwnerCodeSetupPage from "@/features/recovery/page/OwnerCodeSetupPage";
import RecoverAccountPage from "@/features/recovery/page/RecoverAccountPage";
import {
  REQUIRED_PASSWORD_CHANGE_ROUTE,
  OWNER_CODE_SETUP_ROUTE,
} from "@/features/auth/initialSetup";

export const router = createBrowserRouter([
  // Rutas Públicas / Auth
  {
    path: "/login",
    element: <LoginPage />,
    errorElement: <RouteError />,
  },
  {
    path: "/login/2fa",
    element: <TwoFactorPage />,
    errorElement: <RouteError />,
  },
  { path: "/forgot-password", element: <RecoverAccountPage />, errorElement: <RouteError /> },

  // Rutas Protegidas (Requieren Login)
  {
    element: <ProtectedRoute />,
    errorElement: <RouteError />,
    children: [
      {
        path: REQUIRED_PASSWORD_CHANGE_ROUTE,
        element: <ChangePasswordRequiredPage />,
        errorElement: <RouteError />,
      },
      { path: OWNER_CODE_SETUP_ROUTE, element: <OwnerCodeSetupPage />, errorElement: <RouteError /> },
      {
        element: <MainLayout />,
        children: [
          { path: "/", element: <Navigate to="/dashboard" replace /> },
          { path: "dashboard", element: <DashboardPage />, errorElement: <RouteError /> },
          {
            path: "users",
            element: (
              <PermissionRoute permission="USUARIO_VER">
                <UsersPage />
              </PermissionRoute>
            ),
            errorElement: <RouteError />,
          },
          {
            path: "roles",
            element: (
              <PermissionRoute permission="ROL_VER">
                <RolesPage />
              </PermissionRoute>
            ),
            errorElement: <RouteError />,
          },
          { path: "profile", element: <ProfilePage />, errorElement: <RouteError /> },

          // Subrutas del módulo Network (GIS)
          {
            path: "network",
            children: [
              /* { path: "boxes", element: <BoxesPage /> },
              { path: "ports", element: <PortsPage /> },
              { path: "cables", element: <CablesPage /> },
              { path: "nodes", element: <NodesPage /> }, */
            ],
          },
        ],
      },
    ],
  },

  // Ruta 404 (Not Found)
  {
    path: "*",
    element: <div className="p-8 text-center">404 | Página no encontrada</div>,
  },
]);
