import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingIndicator from "./LoadingIndicator";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingIndicator fullScreen message="Loading..." />;
  }

  return user ? children : <Navigate to='/' />;
};

export default PrivateRoute;
