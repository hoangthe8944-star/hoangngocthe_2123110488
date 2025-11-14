import React from 'react';
import { baseUrl } from '../api/api';
import '../styles/OrderDetailModal.css'; // File CSS riêng cho modal

const OrderDetailModal = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        <h2>Chi tiết đơn hàng #{order.id}</h2>
        
        <div className="order-info">
          <div><strong>Ngày đặt:</strong> {new Date(order.orderDate).toLocaleDateString('vi-VN')}</div>
          <div><strong>Trạng thái:</strong> <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span></div>
          <div><strong>Địa chỉ giao hàng:</strong> {order.shippingAddress}</div>
          {order.notes && <div><strong>Ghi chú:</strong> {order.notes}</div>}
        </div>

        <div className="order-items-list">
          {order.orderDetails.map((item, index) => (
            <div key={index} className="order-item">
              <img 
                src={item.imageUrl ? `${baseUrl}/uploads/${item.imageUrl}` : 'https://via.placeholder.com/80'} 
                alt={item.productName} 
              />
              <div className="item-details">
                <p className="item-name">{item.productName}</p>
                <p className="item-price">
                  {new Intl.NumberFormat('vi-VN').format(item.priceAtPurchase)} ₫ x {item.quantity}
                </p>
              </div>
              <p className="item-total">
                {new Intl.NumberFormat('vi-VN').format(item.priceAtPurchase * item.quantity)} ₫
              </p>
            </div>
          ))}
        </div>

        <div className="order-total">
          <strong>Tổng cộng: {new Intl.NumberFormat('vi-VN').format(order.totalPrice)} ₫</strong>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailModal;