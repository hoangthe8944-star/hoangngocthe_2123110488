// src/components/Navbar.jsx
import React from 'react';
// THAY ĐỔI: Import NavLink thay vì Link
import { NavLink } from 'react-router-dom';
import '../App.css'; // Import file CSS mới

function Navbar() {
  return (
    <nav className="admin-navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-brand">
          Admin Panel
        </NavLink>
        <ul className="navbar-links">
          <li>
            <NavLink to="user" className="nav-link">
              Người dùng
            </NavLink>
          </li>
          <li>
            <NavLink to="product" className="nav-link">
              Sản phẩm
            </NavLink>
          </li>
          <li>
            <NavLink to="categories" className="nav-link">
              Danh mục
            </NavLink>
          </li>
          <li>
            <NavLink to="order" className="nav-link">
              Đơn hàng
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;