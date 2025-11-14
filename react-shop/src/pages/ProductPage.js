// src/pages/ProductPage.js
import React, { useState } from 'react';
import ProductList from '../components/product/ProductList';
import ProductForm from '../components/product/ProductForm';

const ProductPage = () => {
  const [productToEdit, setProductToEdit] = useState(null);
  const [refreshList, setRefreshList] = useState(false);

  const handleEditProduct = (product) => {
    setProductToEdit(product);
  };

  const handleSaveSuccess = () => {
    setProductToEdit(null); // Clear form after save
    setRefreshList(!refreshList); // Trigger list refresh
  };

  return (
    <div>
      <h1>Product Management</h1>
      <ProductForm productToEdit={productToEdit} onSaveSuccess={handleSaveSuccess} />
      <hr />
      <ProductList key={refreshList} onEditProduct={handleEditProduct} />
    </div>
  );
};

export default ProductPage;