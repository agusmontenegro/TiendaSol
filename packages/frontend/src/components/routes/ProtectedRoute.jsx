/* eslint-disable react/prop-types */
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const ProtectedRoute = ({ rolesAllowed = [] }) => {
  const { user, loadingAuth } = useAuth();
  const location = useLocation();

  if (loadingAuth) return null;

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (rolesAllowed.length > 0 && !rolesAllowed.includes(user.tipo)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
