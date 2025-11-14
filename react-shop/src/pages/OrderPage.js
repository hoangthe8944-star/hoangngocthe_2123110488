// src/pages/OrderPage.js
import React, { useEffect, useState } from 'react';
import OrderList from '../components/order/OrderList';
import orderApi from '../api/orderApi';

const OrderPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await orderApi.getMyOrders();
      setOrders(response.data || []);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load orders.');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Bạn có chắc muốn hủy đơn hàng này?')) return;

    try {
      await orderApi.cancel(orderId);
      fetchOrders(); // reload danh sách sau khi hủy
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to cancel order.');
    }
  };

  if (loading) return <div className="p-4 text-center">⏳ Đang tải đơn hàng...</div>;
  if (error) return <div className="p-4 text-center text-red-600">{error}</div>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Đơn hàng của tôi</h1>
      <OrderList orders={orders} onCancelOrder={handleCancelOrder} />
    </div>
  );
};

export default OrderPage;
