package com.example.HoangNgocThe_2123110488.service;

import com.example.HoangNgocThe_2123110488.dto.CategoryDto;
import java.util.List;

public interface CategoryService {
    List<CategoryDto> getAll(); // Lấy tất cả danh mục theo cấu trúc cây
    CategoryDto getById(Long id);
    CategoryDto create(CategoryDto categoryDto);
    CategoryDto update(Long id, CategoryDto categoryDto);
    void delete(Long id);
}