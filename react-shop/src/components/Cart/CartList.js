import React from 'react';
import { baseurl } from '../../api/axiosClient';

const CartList = ({ cartItems, onRemoveItem }) => {
  if (!cartItems || cartItems.length === 0) {
    return <div>Your cart is empty.</div>;
  }

  return (
    <table className="cart-table" style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th>Image</th>
          <th>Name</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Total</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {cartItems.map((item) => (
          <tr key={item.id} style={{ borderBottom: '1px solid #ccc' }}>
            <td>
              {item.productImage ? (
                <img
                  src={`${baseurl}/uploads/${item.productImage}`}
                  alt={item.productName}
                  style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                />
              ) : (
                'N/A'
              )}
            </td>
            <td>{item.productName}</td>
            <td>${item.price.toFixed(2)}</td>
            <td>{item.quantity}</td>
            <td>${(item.price * item.quantity).toFixed(2)}</td>
            <td>
              <button onClick={() => onRemoveItem(item.id)}>Remove</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CartList;
