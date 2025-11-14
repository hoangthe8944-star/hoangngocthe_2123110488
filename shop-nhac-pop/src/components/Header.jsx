// src/components/Header.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from '../api/api';
import CategoryMenu from './CategoryMenu'; // Component menu đã tạo
import '../styles/CategoryMenu.css'; // Import CSS cho menu
import { useCart } from '../context/CartContext';
const Header = () => {
  // --- BẮT ĐẦU PHẦN KHAI BÁO STATE VÀ LOGIC ---
  const navigate = useNavigate();

  // State cho dropdown tài khoản (đây là dòng bị thiếu)
  const [accountOpen, setAccountOpen] = useState(false);
  const { cartItemCount } = useCart();
  // State cho dropdown danh mục
  const [categories, setCategories] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  // State cho trạng thái đăng nhập
  const [isLoggedIn, setIsLoggedIn] = useState(!!api.getToken());
  const [user, setUser] = useState(api.getUser());

  // Lấy danh sách categories cho menu
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const responseData = await api.categories.getAll();
        setCategories(responseData || []);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  // Lắng nghe sự kiện thay đổi trạng thái auth
  useEffect(() => {
    const onAuthChange = () => {
      setIsLoggedIn(!!api.getToken());
      setUser(api.getUser());
    };
    window.addEventListener('auth-change', onAuthChange);
    window.addEventListener('storage', onAuthChange);
    return () => {
      window.removeEventListener('auth-change', onAuthChange);
      window.removeEventListener('storage', onAuthChange);
    };
  }, []);

  // Hàm xử lý đăng xuất
  const handleLogout = () => {
    api.auth.logout();
    setAccountOpen(false); // Đóng dropdown sau khi logout
    navigate('/login');
  };
  const handleSearch = (e) => {
    if (e.key === "Enter" && searchTerm.trim()) {
      navigate(`/search?keyword=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm(""); // reset sau khi tìm
    }
  };

  // --- KẾT THÚC PHẦN LOGIC, BẮT ĐẦU PHẦN JSX ---
  return (
    <header className="site-header">
      <div className="container-centered header-inner">
        <Link to="/" className="cursor-pointer site-logo">POPShop</Link>

        <nav className="primary-nav">
          <div
            className="relative nav-item"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <div className="cursor-pointer">Danh mục</div>
            {dropdownOpen && (
              <CategoryMenu
                categories={categories}
                closeDropdown={() => setDropdownOpen(false)}
              />
            )}
          </div>
          <Link to="/shop" className="nav-item cursor-pointer">Shop</Link>
          <Link to="/hot" className="nav-item cursor-pointer">Hot</Link>
        </nav>

        <input
          className="header-search"
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleSearch}
        />

        <div className="relative">
          <button className="account-btn" onClick={() => setAccountOpen(!accountOpen)}>Tài khoản</button>
          {accountOpen && (
            <div className="account-panel">
              <ul>
                {!isLoggedIn ? (
                  <>
                    <li><Link to="/register" onClick={() => setAccountOpen(false)}>Đăng ký</Link></li>
                    <li><Link to="/login" onClick={() => setAccountOpen(false)}>Đăng nhập</Link></li>
                  </>
                ) : (
                  <>
                    {user?.username && <li><p className="px-4 py-2 font-bold">{user.username}</p></li>}
                    {user?.role === 'ROLE_ADMIN' && (
                      <li>
                        <a
                          href="http://localhost:3000"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setAccountOpen(false)}
                          className="block px-4 py-2 text-gray-800 hover:bg-gray-100" // Giữ style giống các Link khác
                        >
                          Trang quản trị
                        </a>
                      </li>)}
                    <li><Link to="/profile" onClick={() => setAccountOpen(false)}>Thông tin tài khoản</Link></li>

                    <li><Link to="/cart" className="action-button relative">
                      Giỏ hàng
                      {cartItemCount > 0 && (
                        <span className="cart-badge">
                          {cartItemCount}
                        </span>
                      )}
                    </Link>    </li>
                    <li><Link to="/order" onClick={() => setAccountOpen(false)}>Đơn hàng</Link></li>
                    <li onClick={handleLogout} className="cursor-pointer text-red-500 px-4 py-2 hover:bg-gray-100">Đăng xuất</li>
                  </>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;