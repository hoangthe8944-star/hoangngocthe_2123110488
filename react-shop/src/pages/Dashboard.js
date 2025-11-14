// src/pages/Dashboard.js
import React, { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

const Dashboard = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    axiosClient.get('/user/profile')
      .then(res => setProfile(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!profile) return <p>Đang tải dữ liệu...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Xin chào, {profile.name}</h1>
      <p>Email: {profile.email}</p>
      <button
        className="mt-4 bg-red-500 text-white p-2 rounded"
        onClick={() => {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }}
      >
        Đăng xuất
      </button>
    </div>
  );
};

export default Dashboard;
