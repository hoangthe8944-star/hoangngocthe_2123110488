import React from 'react';
import OrderHistory from './OrderHistoryPage'; // Giả sử bạn đặt tên component là OrderHistory

const OrderPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Container chung cho trang */}
      <OrderHistory />
    </div>
  );
};

export default OrderPage;