import React, { useEffect, useState } from 'react';
import CartList from '../components/Cart/CartList';
import cartApi from '../api/cartApi';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCart = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await cartApi.getMyCart();
      // đảm bảo luôn là mảng
      setCartItems(response.data.items || []);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load cart.');
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemoveItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to remove this item from cart?')) return;

    try {
      await cartApi.removeItem(itemId);
      fetchCart(); // reload cart sau khi xóa
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to remove item.');
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm('Are you sure you want to clear the cart?')) return;

    try {
      await cartApi.clearCart();
      fetchCart();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to clear cart.');
    }
  };

  if (loading) return <div className="text-center p-4">⏳ Loading cart...</div>;
  if (error) return <div className="text-center text-red-600 p-4">{error}</div>;

  return (
    <div>
      <h1>My Cart</h1>
      <button onClick={handleClearCart} disabled={cartItems.length === 0}>
        Clear Cart
      </button>
      <CartList cartItems={cartItems} onRemoveItem={handleRemoveItem} />
    </div>
  );
};

export default CartPage;
