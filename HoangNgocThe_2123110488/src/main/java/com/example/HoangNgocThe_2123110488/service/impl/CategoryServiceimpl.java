package com.example.HoangNgocThe_2123110488.service.impl;

import com.example.HoangNgocThe_2123110488.dto.CategoryDto;
import com.example.HoangNgocThe_2123110488.entity.Category;
import com.example.HoangNgocThe_2123110488.exceptions.ResourceNotFoundException;
import com.example.HoangNgocThe_2123110488.mapper.CategoryMapper;
import com.example.HoangNgocThe_2123110488.repository.CategoryRepository;
import com.example.HoangNgocThe_2123110488.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryServiceimpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    @Override
    @Transactional(readOnly = true)
    public List<CategoryDto> getAll() {
        // Chỉ lấy các category gốc (không có cha) để xây dựng cây từ trên xuống
        List<Category> rootCategories = categoryRepository.findByParentIsNull();
        return rootCategories.stream()
                .map(CategoryMapper::toDto) // Mapper sẽ xử lý đệ quy cây con
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public CategoryDto getById(Long id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
        return CategoryMapper.toDto(category);
    }

    @Override
    @Transactional
    public CategoryDto create(CategoryDto categoryDto) {
        if (categoryRepository.existsByName(categoryDto.getName())) {
            throw new IllegalStateException("Category name already exists");
        }

        // 1. Chuyển DTO thành Entity
        Category category = CategoryMapper.toEntity(categoryDto);

        // 2. Xử lý logic gán category cha
        setParentCategory(category, categoryDto.getParentId());

        // 3. Lưu và trả về DTO
        Category savedCategory = categoryRepository.save(category);
        return CategoryMapper.toDto(savedCategory);
    }

    @Override
    @Transactional
    public CategoryDto update(Long id, CategoryDto categoryDto) {
        Category existingCategory = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));

        // Kiểm tra nếu tên mới đã tồn tại ở category khác
        categoryRepository.findByName(categoryDto.getName()).ifPresent(cat -> {
            if (!cat.getId().equals(id)) {
                throw new IllegalStateException("Category name already exists");
            }
        });

        // Cập nhật thông tin cơ bản
        existingCategory.setName(categoryDto.getName());
        existingCategory.setDescription(categoryDto.getDescription());

        // Cập nhật category cha
        setParentCategory(existingCategory, categoryDto.getParentId());
        
        Category updatedCategory = categoryRepository.save(existingCategory);
        return CategoryMapper.toDto(updatedCategory);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        if (!categoryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Category not found with id: " + id);
        }
        categoryRepository.deleteById(id);
    }

    /**
     * Hàm helper để tìm và gán category cha cho một category.
     */
    private void setParentCategory(Category child, Long parentId) {
        if (parentId != null) {
            // Nếu có parentId, tìm category cha trong DB
            Category parentCategory = categoryRepository.findById(parentId)
                    .orElseThrow(() -> new ResourceNotFoundException("Parent category not found with id: " + parentId));
            child.setParent(parentCategory);
        } else {
            // Nếu không có parentId, đây là category gốc
            child.setParent(null);
        }
    }
}