import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../state/AuthContext";

export default function RequireOwner({ children }) {
  const { isOwner } = useAuth();
  const location = useLocation();

  if (!isOwner) {
    // Redirect to login and remember where the user came from
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
}
