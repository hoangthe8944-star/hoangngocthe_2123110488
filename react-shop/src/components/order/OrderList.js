// src/components/order/OrderList.js
import React from 'react';

const OrderList = ({ orders, onCancelOrder }) => {
  if (!orders || orders.length === 0) {
    return <p className="p-4 text-center">Bạn chưa có đơn hàng nào.</p>;
  }

  return (
    <table className="min-w-full border border-gray-300">
      <thead>
        <tr className="bg-gray-100">
          <th className="border px-2 py-1">Mã đơn hàng</th>
          <th className="border px-2 py-1">Tổng tiền</th>
          <th className="border px-2 py-1">Trạng thái</th>
          <th className="border px-2 py-1">Hành động</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id} className="hover:bg-gray-50">
            <td className="border px-2 py-1">{order.orderCode || order.id}</td>
            <td className="border px-2 py-1">
              {typeof order.total === 'number'
                ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.total)
                : order.total}
            </td>
            <td className="border px-2 py-1">{order.status}</td>
            <td className="border px-2 py-1 space-x-2">
              {onCancelOrder && order.status !== 'CANCELLED' && (
                <button
                  onClick={() => onCancelOrder(order.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Hủy
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default OrderList;
