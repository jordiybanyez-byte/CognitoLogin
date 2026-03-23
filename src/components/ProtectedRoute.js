import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "react-oidc-context";

export function ProtectedRoute({ children }) {
  const auth = useAuth();

  if (auth.isLoading) return <div>Cargando...</div>;

  if (!auth.isAuthenticated) return <Navigate to="/login" replace />;

  return children;
}