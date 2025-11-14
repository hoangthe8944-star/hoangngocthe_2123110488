// Tạo file src/pages/PaymentResultPage.jsx
import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const PaymentResultPage = () => {
    const location = useLocation();
    const { refreshCart } = useCart();
    const [status, setStatus] = useState('processing'); // 'processing', 'success', 'error'
    const [message, setMessage] = useState('');

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const resultCode = params.get('resultCode');

        if (resultCode === '0') {
            setStatus('success');
            setMessage('Thanh toán thành công! Đơn hàng của bạn đang được xử lý.');
            // Kích hoạt cập nhật giỏ hàng (sẽ thấy giỏ hàng trống)
            refreshCart(); 
        } else {
            setStatus('error');
            setMessage(`Thanh toán thất bại. Mã lỗi: ${resultCode}. Vui lòng thử lại.`);
        }
    }, [location, refreshCart]);

    return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
            {status === 'success' && <h1 style={{color: 'green'}}>Thành công!</h1>}
            {status === 'error' && <h1 style={{color: 'red'}}>Thất bại!</h1>}
            <p>{message}</p>
            <Link to="/">Về trang chủ</Link>
        </div>
    );
};

export default PaymentResultPage;