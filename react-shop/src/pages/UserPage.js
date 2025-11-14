import React, { useState } from 'react';
import UserForm from '../components/user/UserForm';
import UserList from '../components/user/UserList';

const UserPage = () => {
  const [editingUser, setEditingUser] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSaveSuccess = () => {
    setEditingUser(null);
    setRefreshKey((prev) => prev + 1); // Cập nhật list sau khi lưu
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>User Management</h1>
      <div style={styles.content}>
        <div style={styles.formSection}>
          <UserForm userToEdit={editingUser} onSaveSuccess={handleSaveSuccess} />
        </div>
        <div style={styles.listSection}>
          <UserList key={refreshKey} onEditUser={setEditingUser} />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '20px', fontFamily: 'Arial, sans-serif' },
  header: { textAlign: 'center', color: '#333' },
  content: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '40px' },
  formSection: { flex: 1 },
  listSection: { flex: 2 },
};

export default UserPage;
