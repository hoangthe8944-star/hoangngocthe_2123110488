import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../api/api'; // Đảm bảo đường dẫn này đúng

// 1. Tạo Context
const CartContext = createContext();

// 2. Tạo một custom hook để dễ dàng sử dụng Context
export const useCart = () => {
  return useContext(CartContext);
};

// 3. Tạo Provider Component
export const CartProvider = ({ children }) => {
  const [cartItemCount, setCartItemCount] = useState(0);
  const isLoggedIn = !!api.getToken(); // Lấy trạng thái đăng nhập

  // Hàm để lấy và cập nhật số lượng trong giỏ hàng
const fetchCartCount = async () => {
  try {
    const cartData = await api.cart.getMyCart();
    const totalItems = cartData?.cartItems?.reduce((sum, item) => sum + item.quantity, 0) || 0;
    setCartItemCount(totalItems);
  } catch (error) {
    console.error("Failed to fetch cart count:", error);
    setCartItemCount(0);
  }
};

  // useEffect để chạy khi component mount và khi trạng thái đăng nhập thay đổi
  useEffect(() => {
    fetchCartCount(); // Gọi lần đầu

    // Thiết lập các listener để tự động cập nhật giỏ hàng
    window.addEventListener('cart-updated', fetchCartCount); // Khi giỏ hàng thay đổi
    window.addEventListener('auth-change', fetchCartCount);  // Khi đăng nhập/đăng xuất

    // Dọn dẹp listener khi component unmount
    return () => {
      window.removeEventListener('cart-updated', fetchCartCount);
      window.removeEventListener('auth-change', fetchCartCount);
    };
  }, [isLoggedIn]); // Chạy lại hiệu ứng này mỗi khi 'isLoggedIn' thay đổi

  // Cung cấp state và hàm cho các component con
  const value = { cartItemCount, refreshCart: fetchCartCount };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}; // <--- Lỗi có thể nằm ở gần đây, đảm bảo không có ký tự thừa sau dấu ;