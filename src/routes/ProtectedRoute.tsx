import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { paths } from "./paths";

export function ProtectedRoute() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return (
      <Navigate to={paths.login} replace state={{ from: location.pathname }} />
    );
  }

  return <Outlet />;
}
