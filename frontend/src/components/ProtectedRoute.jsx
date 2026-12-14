import React from "react";
import { useAuth } from "../context/AuthContext";
import Loader from "./Loader";
import Unauthorized from "../pages/Unauthorized";

export default function ProtectedRoute({
  allowedRoles = [],
  children,
}) {
  const {
    connected,
    loading,
    role,
  } = useAuth();

  // Wallet still connecting
  if (loading) {
    return <Loader text="Connecting Wallet..." />;
  }

  // Not connected
  if (!connected) {
    return <Loader text="Waiting for Wallet..." />;
  }

  // No restriction
  if (allowedRoles.length === 0) {
    return children;
  }

  // Role allowed
  if (allowedRoles.includes(role)) {
    return children;
  }

  // Wrong role
  return <Unauthorized />;
}