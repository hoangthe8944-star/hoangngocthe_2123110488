package com.example.HoangNgocThe_2123110488.mapper;

import com.example.HoangNgocThe_2123110488.dto.CategoryDto;
import com.example.HoangNgocThe_2123110488.entity.Category;

import java.util.stream.Collectors;

public class CategoryMapper {

    /**
     * Chuyển đổi từ Category Entity sang Category DTO (bao gồm cả cây con).
     */
    public static CategoryDto toDto(Category category) {
        if (category == null) {
            return null;
        }

        CategoryDto dto = CategoryDto.builder()
                .id(category.getId())
                .name(category.getName())
                .description(category.getDescription())
                .build();

        // Xử lý thông tin của cha
        if (category.getParent() != null) {
            dto.setParentId(category.getParent().getId());
            dto.setParentName(category.getParent().getName());
        }

        // Xử lý đệ quy cho các con
        if (category.getChildren() != null && !category.getChildren().isEmpty()) {
            dto.setChildren(category.getChildren().stream()
                    .map(CategoryMapper::toDto) // Gọi lại chính nó để chuyển đổi từng đứa con
                    .collect(Collectors.toList()));
        }

        return dto;
    }

    /**
     * Chuyển đổi từ Category DTO sang Category Entity (chỉ các trường cơ bản).
     * Việc gán 'parent' sẽ do Service thực hiện.
     */
    public static Category toEntity(CategoryDto dto) {
        if (dto == null) {
            return null;
        }

        return Category.builder()
                .id(dto.getId()) // Cần cho việc cập nhật
                .name(dto.getName())
                .description(dto.getDescription())
                .build();
    }
}