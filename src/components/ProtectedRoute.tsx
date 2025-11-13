import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const location = useLocation();
  const isLoggedIn = useAppSelector((state) => state?.userPersist?.userLogin);
  const userStatus = useAppSelector((state) => state?.userPersist?.userStatus);

  if (!isLoggedIn && location.pathname !== "/login") {
    return <Navigate to="/login" replace />;
  }
  if (userStatus === "PENDING" && location.pathname !== "/goals") {
    return <Navigate to="/goals" replace />;
  }
  if (userStatus === "INCOMPLETE" && location.pathname !== "/test") {
    return <Navigate to="/test" replace />;
  }
  if (userStatus === "COMPLETED" && location.pathname === "/test") {
    return <Navigate to="/results" replace />;
  }
  if (userStatus === "COMPLETED" && (location.pathname === "/goals" || location.pathname === "/test" || location.pathname === "/login")) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
}
