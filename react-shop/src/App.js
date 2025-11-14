// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PrivateRoute from "./routes/PrivateRoute";
import AdminLayout from "./layout/AdminLayout";
import UserPage from "./pages/UserPage";
import ProductPage from "./pages/ProductPage";
import CategoriesPage from "./pages/CategoryPage";
import Login from './pages/login';
import Order from './pages/OrderPage'
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/Login" element={<Login />} />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<div>Chào mừng đến Admin Panel!</div>} />
          <Route path="user" element={<UserPage />} />
          <Route path="product" element={<ProductPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="order" element={<Order />} />
        </Route>

        {/* Nếu path không khớp → redirect login */}
        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
