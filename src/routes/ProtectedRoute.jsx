/* eslint-disable react-refresh/only-export-components */
import { Navigate } from "react-router-dom";

export const role = localStorage.getItem("userRole");  

export function ProtectedRoute({ children, allowedRoles = [] }) {
  const token = localStorage.getItem("accessToken");

  if (!token || !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
