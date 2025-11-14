import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import { useCart } from '../context/CartContext'; // Hook để refresh header
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import '../styles/cart.css'; // File CSS cho trang này
import { baseUrl } from "../api/api";

const CartPage = () => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { refreshCart } = useCart(); // Lấy hàm refresh từ context
    const [isProcessing, setIsProcessing] = useState(false);

    const fetchCartData = async () => {
        try {
            setLoading(true);
            const cartData = await api.cart.getMyCart();
            setCart(cartData);
        } catch (err) {
            const errorMessage = err.response?.data?.error || // Ưu tiên 1
                err.response?.data?.message || // Ưu tiên 2
                (typeof err.response?.data === 'string' ? err.response.data : null) || // Ưu tiên 3
                err.message || // Ưu tiên 4
                'An unexpected error occurred.'; // Mặc định

            setError('Failed to save product. ' + errorMessage);
            console.error("Full error object:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCartData();
    }, []);

    const handleUpdateQuantity = async (itemId, newQuantity) => {
        if (newQuantity < 1) return; // Số lượng không được nhỏ hơn 1
        try {
            const updatedCart = await api.cart.updateCartItem(itemId, { quantity: newQuantity });
            setCart(updatedCart);
            refreshCart(); // Cập nhật lại số lượng trên header
        } catch (err) {
            console.error('Lỗi khi cập nhật số lượng:', err);
        }
    };

    const handleRemoveItem = async (itemId) => {
        if (window.confirm('Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?')) {
            try {
                await api.cart.deleteItem(itemId);
                await fetchCartData(); // Tải lại toàn bộ giỏ hàng
                refreshCart(); // Cập nhật lại số lượng trên header
            } catch (err) {
                console.error('Lỗi khi xóa sản phẩm:', err);
            }
        }
    };

    if (loading) return <div className="cart-status">⏳ Đang tải giỏ hàng...</div>;
    if (error) return <div className="cart-status error">{error}</div>;

    if (!cart || !cart.cartItems || cart.cartItems.length === 0) {
        return (
            <div className="cart-status empty-cart">
                <h2>Giỏ hàng của bạn đang trống</h2>
                <p>Hãy khám phá và thêm sản phẩm bạn yêu thích vào giỏ hàng nhé!</p>
                <Link to="/" className="btn btn-primary">Tiếp tục mua sắm</Link>
            </div>
        );
    }
    const handleCheckout = async () => {
        setIsProcessing(true);
        setError(null);
        try {
            const response = await api.payment.createMomo();
            if (response.payUrl) {
                // Chuyển hướng người dùng đến trang MoMo
                window.location.href = response.payUrl;
            } else {
                setError("Không thể tạo link thanh toán.");
            }
        } catch (err) {
            setError(err.message || "Đã xảy ra lỗi khi thanh toán.");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="cart-page-container">
            <h1>Giỏ hàng của bạn</h1>
            <div className="cart-layout">
                <div className="cart-items-list">
                    {cart.cartItems.map(item => (
                        <div key={item.id} className="cart-item">
                            <img
                                src={item.imageUrl ? `${baseUrl}/uploads/${item.imageUrl}` : '/path/to/default-image.png'}
                                alt={item.productName}
                                className="cart-item-image"
                            />
                            <div className="cart-item-details">
                                <p className="item-name">{item.productName}</p>
                                <p className="item-price">{new Intl.NumberFormat('vi-VN').format(item.price)} ₫</p>
                            </div>
                            <div className="cart-item-quantity">
                                <button onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}><FiMinus /></button>
                                <input type="number" value={item.quantity} readOnly />
                                <button onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}><FiPlus /></button>
                            </div>
                            <p className="cart-item-subtotal">
                                {new Intl.NumberFormat('vi-VN').format(item.price * item.quantity)} ₫
                            </p>
                            <button className="cart-item-remove" onClick={() => handleRemoveItem(item.id)}>
                                <FiTrash2 />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="order-summary">
                    <h2>Tóm tắt đơn hàng</h2>
                    <div className="summary-row">
                        <span>Tạm tính</span>
                        <span>{new Intl.NumberFormat('vi-VN').format(cart.totalPrice)} ₫</span>
                    </div>
                    <div className="summary-row">
                        <span>Giảm giá</span>
                        <span>0 ₫</span>
                    </div>
                    <div className="summary-total">
                        <span>Tổng cộng</span>
                        <span>{new Intl.NumberFormat('vi-VN').format(cart.totalPrice)} ₫</span>
                    </div>
                    <button
                        className="btn btn-primary btn-checkout"
                        onClick={handleCheckout}
                        disabled={isProcessing}
                    >
                        {isProcessing ? 'Đang xử lý...' : 'Tiến hành thanh toán'}
                    </button>                </div>
            </div>
        </div>
    );
};

export default CartPage;