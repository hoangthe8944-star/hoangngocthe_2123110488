import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Profile() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editing, setEditing] = useState(false); // trạng thái edit
    const [formData, setFormData] = useState({}); // dữ liệu form edit
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        async function fetchProfile() {
            try {
                setLoading(true);
                setError("");

                if (api.user && typeof api.user.profile === "function") {
                    const data = await api.user.profile();
                    setUser(data);
                    setFormData(data); // khởi tạo formData khi fetch thành công
                    setOrders(data.orders || []);
                    return;
                }

                const res = await api.client.get("/api/profile");
                setUser(res.data);
                setFormData(res.data);
                setOrders(res.data.orders || []);

            } catch (err) {
                console.error("Lỗi khi lấy thông tin user:", err);
                setError(err.message || "Lỗi khi lấy thông tin user");
                const status = err.status || err.original?.response?.status || err.response?.status;
                if (status === 401) {
                    api.setToken(null);
                    localStorage.removeItem("user");
                    navigate("/login");
                }
            } finally {
                setLoading(false);
            }
        }

        const token = api.getToken ? api.getToken() : localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }

        fetchProfile();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSave = async () => {
        setSaving(true);
        setError("");
        try {
            const updatedUser = await api.user.updateProfile(formData);
            setUser(updatedUser);
            setFormData(updatedUser);
            setEditing(false);
            alert("Cập nhật thông tin thành công!");
        } catch (err) {
            const message = err.response?.data?.message || err.message || "Cập nhật thất bại";
            setError(message);
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-6 text-center">⏳ Đang tải...</div>;
    if (error) return <div className="p-6 text-center text-red-600">{error}</div>;
    if (!user) return null;

    return (
        <div className="profile-container">
            <h1 className="profile-title">Thông tin tài khoản</h1>

            {!editing ? (
                <div className="profile-info">
                    <p><strong>Họ tên:</strong> {user.name}</p>
                    <p><strong>Tên đăng nhập:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Phone:</strong> {user.phone}</p>
                    <p><strong>Địa chỉ:</strong> {user.address}</p>
                    <button
                        className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
                        onClick={() => setEditing(true)}
                    >
                        Chỉnh sửa
                    </button>
                </div>
            ) : (
                <div className="profile-edit-form space-y-2">
                    <div>
                        <label>Họ tên:</label>
                        <input name="name" value={formData.name} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Email:</label>
                        <input name="email" value={formData.email} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Phone:</label>
                        <input name="phone" value={formData.phone} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Địa chỉ:</label>
                        <input name="address" value={formData.address} onChange={handleChange} />
                    </div>

                    <div className="flex space-x-2 mt-2">
                        <button
                            className="bg-green-500 text-white px-4 py-2 rounded"
                            onClick={handleSave}
                            disabled={saving}
                        >
                            {saving ? "Đang lưu..." : "Lưu"}
                        </button>
                        <button
                            className="bg-gray-400 text-white px-4 py-2 rounded"
                            onClick={() => {
                                setEditing(false);
                                setFormData(user); // reset form nếu hủy
                            }}
                        >
                            Hủy
                        </button>
                    </div>
                    {error && <p className="text-red-600">{error}</p>}
                </div>
            )}

            <h2 className="orders-title mt-6">Đơn hàng</h2>
            {orders.length > 0 ? (
                <table className="orders-table">
                    <thead>
                        <tr>
                            <th>Mã</th>
                            <th>Tổng</th>
                            <th>Trạng thái</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((o, i) => (
                            <tr key={i}>
                                <td>{o.orderCode || o.id}</td>
                                <td>{o.total}</td>
                                <td>{o.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p className="no-orders">Bạn chưa có đơn hàng nào.</p>
            )}
        </div>
    );
}
