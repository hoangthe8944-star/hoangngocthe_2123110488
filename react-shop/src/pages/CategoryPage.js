// src/pages/CategoryPage.js
import React, { useState } from 'react';
import CategoryList from '../components/category/CategoryList';
import CategoryForm from '../components/category/CategoryForm';

const CategoryPage = () => {
  const [categoryToEdit, setCategoryToEdit] = useState(null);
  const [refreshList, setRefreshList] = useState(false);

  const handleEditCategory = (category) => {
    setCategoryToEdit(category);
  };

  const handleSaveSuccess = () => {
    setCategoryToEdit(null); // Clear form after save
    setRefreshList(!refreshList); // Trigger list refresh
  };

  return (
    <div>
      <h1>Category Management</h1>
      <CategoryForm categoryToEdit={categoryToEdit} onSaveSuccess={handleSaveSuccess} />
      <hr />
      <CategoryList key={refreshList} onEditCategory={handleEditCategory} />
    </div>
  );
};

export default CategoryPage;