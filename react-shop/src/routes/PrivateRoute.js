// src/routes/PrivateRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    // Chưa đăng nhập → chuyển về login
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default PrivateRoute;
