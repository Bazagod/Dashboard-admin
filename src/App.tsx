import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { queryClient } from "@/lib/queryClient";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { paths } from "@/routes/paths";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { LoginPage } from "@/components/LoginPage";
import { PrimeIcon } from "@/components/PrimeIcon";

const DashboardPage = lazy(() =>
  import("@/pages/DashboardPage").then((m) => ({ default: m.DashboardPage })),
);
const UsersPage = lazy(() =>
  import("@/pages/UsersPage").then((m) => ({ default: m.UsersPage })),
);
const ReportsPage = lazy(() =>
  import("@/pages/ReportsPage").then((m) => ({ default: m.ReportsPage })),
);
const SettingsPage = lazy(() =>
  import("@/pages/SettingsPage").then((m) => ({ default: m.SettingsPage })),
);

function PageFallback() {
  return (
    <div className="flex justify-center py-20">
      <PrimeIcon name="spinner" className="pi-spin text-2xl text-indigo-600" />
    </div>
  );
}

function PublicOnlyLogin() {
  const { user } = useAuth();
  if (user) return <Navigate to={paths.dashboard} replace />;
  return <LoginPage />;
}

function RootRedirect() {
  const { user } = useAuth();
  return <Navigate to={user ? paths.dashboard : paths.login} replace />;
}

function AppRoutes() {
  const { theme } = useTheme();

  return (
    <>
      <Toaster richColors position="top-right" closeButton theme={theme} />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path={paths.login} element={<PublicOnlyLogin />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route
                index
                element={<Navigate to={paths.dashboard} replace />}
              />
              <Route path={paths.dashboard} element={<DashboardPage />} />
              <Route path={paths.users} element={<UsersPage />} />
              <Route path={paths.reports} element={<ReportsPage />} />
              <Route path={paths.settings} element={<SettingsPage />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to={paths.dashboard} replace />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
