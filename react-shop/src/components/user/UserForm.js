import React, { useState, useEffect } from 'react';
import userApi from '../../api/userApi'; // tạo file này tương tự categoryApi

const UserForm = ({ userToEdit, onSaveSuccess }) => {
  const [user, setUser] = useState({
    username: '',
    password: '',
    email: '',
    role: '',
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userToEdit) {
      setUser(userToEdit);
    } else {
      setUser({
        username: '',
        password: '',
        email: '',
        role: '',
      });
    }
  }, [userToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      if (userToEdit) {
        await userApi.update(userToEdit.id, user);
      } else {
        await userApi.create(user);
      }
      onSaveSuccess();
      setUser({ username: '', password: '', email: '', role: '' });
    } catch (err) {
      setError('Failed to save user. ' + (err.response?.data || err.message));
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{userToEdit ? 'Edit User' : 'Add New User'}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div>
        <label>Username:</label>
        <input
          type="text"
          name="username"
          value={user.username}
          onChange={handleChange}
          required
        />
      </div>

      {!userToEdit && (
        <div>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={user.password}
            onChange={handleChange}
            required
          />
        </div>
      )}

      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={user.email}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Role:</label>
        <select
          name="role"
          value={user.role}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Role --</option>
          <option value="ADMIN">Admin</option>
          <option value="USER">User</option>
        </select>
      </div>

      <button type="submit">{userToEdit ? 'Update' : 'Save'}</button>
    </form>
  );
};

export default UserForm;
