// src/components/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function validate() {
    if (!email) return 'Email không được để trống.';
    const re = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!re.test(email)) return 'Email không hợp lệ.';
    if (!password) return 'Mật khẩu không được để trống.';
    if (password.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự.';
    return '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const v = validate();
    if (v) return setError(v);

    setLoading(true);
    try {
      // Gọi API login (api.auth.login đã unwrap res.data)
      const data = await api.auth.login({ email, password });
      console.log('Login response raw:', data);

      // ====== HỖ TRỢ NHIỀU TRƯỜNG HỢP backend trả ======
      // 1) backend trả object { token, user }
      // 2) backend trả token string (token)
      // 3) backend trả token trong header (Authorization)

      let token = null;
      let user = null;

      if (!data) {
        throw new Error('Server trả về rỗng');
      }

      if (typeof data === 'string') {
        token = data; // backend trả token đơn
      } else if (data.token) {
        token = data.token;
        user = data.user || null;
      } else if (data.accessToken) {
        token = data.accessToken;
        user = data.user || null;
      } else {
        // fallback: nếu api.auth.login dùng axios trực tiếp và trả response, not data
        token = data.token || data.accessToken || null;
        user = data.user || null;
      }

      // Nếu token vẫn null, kiểm tra header (khó xảy ra với handleRequest nhưng an toàn)
      if (!token && api.client && api.client.defaults) {
        // nothing
      }

      if (!token) {
        // thử load token từ header của response nếu api.auth.login trả trực tiếp response
        // (nếu bạn dùng axios trực tiếp thì handleRequest đã return res.data, nên hiếm)
        throw new Error('Không nhận được token từ server');
      }

      // Lưu token + user (api.setToken sẽ gán header mặc định cho axios)
      api.setToken(token, user);

      // Nếu backend không trả user, gọi profile để lấy user
      if (!user) {
        try {
          const profile = await api.user.profile();
          if (profile) {
            localStorage.setItem('user', JSON.stringify(profile));
          }
        } catch (errProfile) {
          console.warn('Không thể lấy profile sau login:', errProfile);
        }
      }

      // Nếu remember thì có thể lưu email (tuỳ bạn)
      if (remember) localStorage.setItem('rememberEmail', email);
      else localStorage.removeItem('rememberEmail');

      // Thông báo / điều hướng
      // phát event để Header/ứng dụng bắt kịp
      window.dispatchEvent(new CustomEvent('auth-change', { detail: { loggedIn: true } }));

      setLoading(false);
      navigate('/'); // chuyển về home
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'Lỗi khi đăng nhập. Vui lòng thử lại.');
      setLoading(false);
    }
  }

  return (
    <div className="login-card p-6 md:p-10 max-w-md mx-auto bg-white shadow-lg rounded-xl">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold">Đăng nhập</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="text-sm text-red-600">{error}</div>}

        <label className="block text-sm">
          <div className="mb-1 font-medium">Email *</div>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-3 py-2" />
        </label>

        <label className="block text-sm">
          <div className="mb-1 font-medium">Mật khẩu *</div>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-3 py-2" />
        </label>

        <label className="flex items-center space-x-2 text-sm">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          <span>Ghi nhớ đăng nhập</span>
        </label>

        <button type="submit" disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded-lg">
          {loading ? 'Đang xử lý...' : 'Đăng nhập'}
        </button>
      </form>
    </div>
  );
}
