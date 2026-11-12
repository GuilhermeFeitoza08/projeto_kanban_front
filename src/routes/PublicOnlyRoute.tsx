import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "@/hooks/useAuth";

type PublicOnlyRouteProps = { children: ReactNode };

type LocationState = { from?: string } | null;

export function PublicOnlyRoute({ children }: PublicOnlyRouteProps) {
  const { user } = useAuth();
  const location = useLocation();

  if (user) {
    const from = (location.state as LocationState)?.from;
    return <Navigate to={from ?? "/dashboard"} replace />;
  }
  return children;
}
