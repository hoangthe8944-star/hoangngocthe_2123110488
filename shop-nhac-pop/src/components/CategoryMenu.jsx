import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CategoryMenu.css'; // Import file CSS riêng cho menu

/**
 * Component con, đệ quy để render từng mục menu và các mục con của nó.
 */
const MenuItem = ({ category, closeDropdown }) => {
  return (
    <li className="menu-item">
      <Link 
        to={`/category/${category.id}`} 
        className="menu-link"
        onClick={closeDropdown}
      >
        <span>{category.name}</span>
        {/* Thêm icon mũi tên nếu có menu con */}
        {category.children && category.children.length > 0 && <span className="arrow">›</span>}
      </Link>
      
      {/* Nếu có danh mục con, render chúng trong một danh sách ul mới */}
      {category.children && category.children.length > 0 && (
        <ul className="submenu">
          {category.children.map(child => (
            <MenuItem key={child.id} category={child} closeDropdown={closeDropdown} />
          ))}
        </ul>
      )}
    </li>
  );
};

/**
 * Component chính để chứa toàn bộ cây menu.
 * Nó nhận vào danh sách categories từ component cha.
 */
const CategoryMenu = ({ categories, closeDropdown }) => {
  if (!categories || categories.length === 0) {
    return null; // Không hiển thị gì nếu không có danh mục
  }

  return (
    <ul className="category-menu-dropdown">
      {categories.map(category => (
        <MenuItem key={category.id} category={category} closeDropdown={closeDropdown} />
      ))}
    </ul>
  );
};

export default CategoryMenu;