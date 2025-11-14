import React from "react";
import { Link } from 'react-router-dom'; // Import Link
import api from '../api/api'; // Import api object
import { useCart } from '../context/CartContext'; // Import useCart để refresh header

const ProductCard = ({ id, title, price, img, quantity }) => { // Sửa badge -> quantity
    const { refreshCart } = useCart(); // Lấy hàm refresh từ context

    const handleAddToCart = async (e) => {
        e.stopPropagation(); // Ngăn sự kiện click lan ra thẻ Link cha
        e.preventDefault(); // Ngăn hành vi mặc định

        try {
            // Chuẩn bị payload
            const payload = {
                productId: id,
                quantity: 1, // Mặc định thêm 1 sản phẩm
            };
            
            // Gọi API
            await api.cart.addCartItem(payload);

            // Thông báo thành công
            alert(`Đã thêm "${title}" vào giỏ hàng!`);

            // Gửi sự kiện để Header cập nhật lại số lượng
            window.dispatchEvent(new Event('cart-updated'));
            
            // Hoặc gọi trực tiếp hàm refresh từ context
            // refreshCart();

        } catch (error) {
            console.error("Lỗi khi thêm vào giỏ hàng:", error);
            // Nếu lỗi 403 (chưa đăng nhập), chuyển hướng đến trang login
            if (error.response?.status === 403 || error.response?.status === 401) {
                alert("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng.");
                window.location.href = '/login'; // Chuyển hướng
            } else {
                alert("Đã xảy ra lỗi khi thêm sản phẩm.");
            }
        }
    };

    return (
        // Bọc toàn bộ card trong một thẻ Link để click vào sẽ đi đến trang chi tiết
        <Link to={`/product/${id}`} className="product-card-link">
            <div className="product-card">
                {/* Hình ảnh */}
                <div className="media">
                    {/* ... phần hình ảnh và badge giữ nguyên ... */}
                    {img ? (
                        <img src={img} alt={title} className="product-image" />
                    ) : (
                        <div className="no-image">No Image</div>
                    )}

                    {quantity > 0 && (
                        <div className="badge">{quantity} left</div>
                    )}
                    
                    {/* Overlay hover */}
                    <div className="overlay">
                        <div className="inner">
                            {/* --- THAY ĐỔI Ở ĐÂY --- */}
                            <button 
                                className="btn-cart" 
                                onClick={handleAddToCart}
                                title="Thêm vào giỏ hàng"
                            >
                                🛒
                            </button>
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="body">
                    <div className="title">{title}</div>
                    <div className="price">{new Intl.NumberFormat('vi-VN').format(price)}₫</div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;