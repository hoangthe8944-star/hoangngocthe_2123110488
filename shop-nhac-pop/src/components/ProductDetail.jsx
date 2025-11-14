// src/pages/ProductDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api, { baseUrl } from "../api/api"; // Import file api.js của bạn
import "../styles/ProductDetail.css"; // Import file CSS

const ProductDetail = () => {
    const { id } = useParams(); // Lấy id sản phẩm từ URL
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const productData = await api.products.get(id);
                setProduct(productData);
                setError(null);
            } catch (err) {
                setError(
                    "Không thể tải thông tin sản phẩm. Sản phẩm có thể không tồn tại."
                );
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = async () => {
        try {
            // Giả sử API yêu cầu productId và quantity
            await api.cart.addCartItem({
                productId: product.id,
                quantity: quantity,
            });
            alert(`Đã thêm ${quantity} sản phẩm "${product.name}" vào giỏ hàng!`);
            // Tùy chọn: chuyển hướng đến trang giỏ hàng
            // navigate('/cart');
        } catch (err) {
            console.error("Lỗi khi thêm vào giỏ hàng:", err);
            alert("Có lỗi xảy ra, vui lòng thử lại.");
        }
    };

    const increaseQuantity = () => {
        setQuantity((prev) => prev + 1);
    };

    const decreaseQuantity = () => {
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    };

    if (loading) {
        return <div className="loading-container">Đang tải...</div>;
    }

    if (error) {
        return <div className="error-container">{error}</div>;
    }

    if (!product) {
        return null; // Hoặc hiển thị thông báo không tìm thấy sản phẩm
    }

    return (
        <div className="product-detail-container">
            <div className="product-detail-card">
                <div className="product-image-section">
                    <img
                        src={product.imageUrl ? `${baseUrl}/uploads/${product.imageUrl}` : `${baseUrl}/uploads/default.jpg`}
                        alt={product.name}
                    />
                </div>
                <div className="product-info-section">
                    <h1 className="product-title">{product.name}</h1>
                    <p className="product-category">
                        Danh mục: {product.category?.name || "Chưa phân loại"}
                    </p>
                    <p className="product-price">
                        {new Intl.NumberFormat("vi-VN", {
                            style: "currency",
                            currency: "VND",
                        }).format(product.price)}
                    </p>
                    <p className="product-description">{product.description}</p>

                    <div className="product-actions">
                        <div className="quantity-selector">
                            <button onClick={decreaseQuantity} className="quantity-btn">
                                -
                            </button>
                            <span className="quantity-display">{quantity}</span>
                            <button onClick={increaseQuantity} className="quantity-btn">
                                +
                            </button>
                        </div>
                        <button onClick={handleAddToCart} className="add-to-cart-btn">
                            Thêm vào giỏ hàng
                        </button>
                    </div>

                    <div className="product-meta">
                        <span>
                            <strong>SKU:</strong> {product.sku || "N/A"}
                        </span>
                        <span>
                            <strong>Tồn kho:</strong> {product.quantity || 0}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;