// src/pages/Login.js
import React, { useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axiosClient.post('/auth/login', formData);
      console.log('Login response:', res.data); // 👈 Kiểm tra thực tế

      // ✅ Tự động nhận token đúng key
      const token = res.data.token || res.data.accessToken || res.data;

      if (token) {
        localStorage.setItem('token', token);
        alert('Đăng nhập thành công!');
        navigate('/admin');
      } else {
        setError('Không nhận được token từ server');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Email hoặc mật khẩu không đúng hoặc server lỗi!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Đăng Nhập</h2>

        {error && <p className="text-red-500 text-center">{error}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full mb-4 p-2 border rounded"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Mật khẩu"
          value={formData.password}
          onChange={handleChange}
          className="w-full mb-4 p-2 border rounded"
          required
        />

        <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">
          Đăng nhập
        </button>
      </form>
    </div>
  );
};

export default Login;
