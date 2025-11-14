import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api'; // Đảm bảo api.js đã có hàm auth.register

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  function validate() {
    if (!name.trim()) return 'Họ và tên không được để trống.';
    if (!email.trim()) return 'Email không được để trống.';
    const re = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!re.test(email)) return 'Email không hợp lệ.';
    if (!password) return 'Mật khẩu không được để trống.';
    if (password.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự.';
    if (password !== confirm) return 'Mật khẩu xác nhận không khớp.';
    return '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        password: password,
        username: email.trim().split('@')[0] // tự sinh username
        // KHÔNG gửi role => backend tự đặt mặc định USER
      };

      const response = await api.auth.register(payload);

      setSuccess('🎉 Đăng ký thành công! Đang chuyển sang trang đăng nhập...');
      setTimeout(() => {
        navigate('/login');
      }, 1000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data || 'Lỗi khi đăng ký. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="register-card p-6 md:p-10 max-w-md mx-auto bg-white shadow-lg rounded-lg">
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold">Tạo tài khoản</h1>
        <p className="text-sm text-gray-500 mt-1">Nhanh chóng và an toàn</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="text-sm text-red-600">{error}</div>}
        {success && <div className="text-sm text-green-600">{success}</div>}

        <label className="block text-sm">
          <div className="mb-1 font-medium">Họ và tên *</div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nguyễn Văn A"
            className="w-full rounded-lg border px-3 py-2"
          />
        </label>

        <label className="block text-sm">
          <div className="mb-1 font-medium">Email *</div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border px-3 py-2"
          />
        </label>

        <label className="block text-sm">
          <div className="mb-1 font-medium">Mật khẩu *</div>
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ít nhất 6 ký tự"
            className="w-full rounded-lg border px-3 py-2"
          />
        </label>

        <label className="block text-sm">
          <div className="mb-1 font-medium">Xác nhận mật khẩu *</div>
          <input
            type={showPassword ? 'text' : 'password'}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Nhập lại mật khẩu"
            className="w-full rounded-lg border px-3 py-2"
          />
        </label>

        <div className="flex items-center">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
          />
          <span className="ml-2 text-sm">Hiện mật khẩu</span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-green-600 text-white px-4 py-2 font-medium hover:bg-green-700 disabled:opacity-60"
        >
          {loading ? 'Đang xử lý...' : 'Đăng ký'}
        </button>

        <div className="text-center text-sm">
          Đã có tài khoản?{' '}
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="underline font-medium text-blue-600"
          >
            Đăng nhập
          </button>
        </div>
      </form>
    </div>
  );
}
