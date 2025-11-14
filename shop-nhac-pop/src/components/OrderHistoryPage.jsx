import React, { useState, useEffect } from 'react';
import api from '../api/api';
import OrderDetailModal from './OrderDetailModal';
import '../styles/OrderHistoryPage.css'; // File CSS cho trang này

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null); // State để quản lý modal

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const ordersData = await api.orders.list();
        // Sắp xếp đơn hàng mới nhất lên đầu
        ordersData.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
        setOrders(ordersData);
      } catch (err) {
        setError('Không thể tải lịch sử đơn hàng.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
  };

  const handleCloseModal = () => {
    setSelectedOrder(null);
  };

  if (loading) return <div className="order-history-status">⏳ Đang tải lịch sử đơn hàng...</div>;
  if (error) return <div className="order-history-status error">{error}</div>;

  return (
    <div className="order-history-container">
      <h1>Lịch sử đơn hàng</h1>
      {orders.length === 0 ? (
        <p>Bạn chưa có đơn hàng nào.</p>
      ) : (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Mã đơn hàng</th>
              <th>Ngày đặt</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{new Date(order.orderDate).toLocaleDateString('vi-VN')}</td>
                <td>{new Intl.NumberFormat('vi-VN').format(order.totalPrice)} ₫</td>
                <td>
                  <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
                </td>
                <td>
                  <button className="btn-view-details" onClick={() => handleViewDetails(order)}>
                    Xem chi tiết
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Render modal chi tiết đơn hàng */}
      <OrderDetailModal order={selectedOrder} onClose={handleCloseModal} />
    </div>
  );
};

export default OrderHistoryPage;