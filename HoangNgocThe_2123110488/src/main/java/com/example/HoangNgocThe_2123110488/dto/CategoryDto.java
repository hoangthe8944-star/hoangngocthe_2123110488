package com.example.HoangNgocThe_2123110488.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryDto {
    private Long id;
    private String name;
    private String description;

    // --- PHẦN THÊM MỚI ĐỂ PHÂN LỚP ---

    /**
     * ID của category cha.
     * Sử dụng ID thay vì một đối tượng CategoryDto đầy đủ để tránh vòng lặp vô hạn khi serialize (chuyển đổi sang JSON).
     */
    private Long parentId;

    /**
     * Tên của category cha, hữu ích cho việc hiển thị.
     */
    private String parentName;

    /**
     * Danh sách các category con.
     * Kiểu dữ liệu là List<CategoryDto> để client có thể dễ dàng xử lý cấu trúc cây.
     */
    private List<CategoryDto> children;

    // ------------------------------------
}