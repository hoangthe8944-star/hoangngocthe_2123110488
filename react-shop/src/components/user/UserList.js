import React, { useState, useEffect } from 'react';
import userApi from '../../api/userApi'; // tương tự categoryApi

const UserList = ({ onEditUser }) => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    setError(null);
    try {
      const response = await userApi.getAll();
      let usersData = response.data;

      // Nếu là string (JSON text) → parse
      if (typeof usersData === "string") {
        usersData = JSON.parse(usersData);
      }

      // Nếu là object có thuộc tính data/users → lấy mảng thật
      if (usersData.data) usersData = usersData.data;
      if (usersData.users) usersData = usersData.users;

      // Ép về mảng an toàn
      const safeUsers = Array.isArray(usersData)
        ? usersData.map(u => ({
          id: u.id,
          username: u.username,
          email: u.email,
          address: u.address,
          name: u.name,
          role: u.role,
        }))
        : [];

      setUsers(safeUsers);
    } catch (err) {
      setError('Failed to load users. ' + (err.response?.data || err.message));
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userApi.delete(id);
        fetchUsers();
      } catch (err) {
        setError('Failed to delete user. ' + (err.response?.data || err.message));
        console.error(err);
      }
    }
  };

  const handleDetail = (user) => {
    alert(`User Details:
      ID: ${user.id}
      Username: ${user.username}
      Email: ${user.email}
      Address: ${user.address}
    `);
  };

  return (
    <div>
      <h2>User List</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>
                No users found.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.address}</td>
                <td>
                  <button onClick={() => handleDetail(user)}>Detail</button>
                  <button onClick={() => onEditUser(user)}>Edit</button>
                  <button onClick={() => handleDelete(user.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
