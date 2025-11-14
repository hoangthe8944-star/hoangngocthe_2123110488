package com.example.HoangNgocThe_2123110488.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal; // <-- Sử dụng BigDecimal
import com.example.HoangNgocThe_2123110488.entity.Product;

@Data // <-- Annotation này thay thế cho toàn bộ getters, setters, toString, equals, hashCode
@NoArgsConstructor // <-- Tạo constructor không tham số
@AllArgsConstructor // <-- Tạo constructor có tất cả tham số
@Builder // <-- Hỗ trợ tạo đối tượng theo Builder Pattern
public class ProductDto {

    private Long id;
    private String name;
    private String brand; // <-- Thêm brand để đồng bộ với Entity
    private String description;
    private String imageUrl; // <-- Đổi tên cho rõ nghĩa và nhất quán
    private BigDecimal price; // <-- Dùng BigDecimal để đảm bảo chính xác
    private Integer quantity; // <-- Sửa lỗi chính tả
    private Long categoryId;
    private String categoryName;

     public static ProductDto fromEntity(Product product) {
        // Sử dụng @Builder để tạo đối tượng một cách an toàn và dễ đọc
        return ProductDto.builder()
                .id(product.getId())
                .name(product.getName())
                .brand(product.getBrand())
                .description(product.getDescription())
                .imageUrl(product.getImageUrl())
                .price(product.getPrice())
                .quantity(product.getQuantity())
                // Quan trọng: Kiểm tra category có null không trước khi truy cập
                .categoryId(product.getCategory() != null ? product.getCategory().getId() : null)
                .categoryName(product.getCategory() != null ? product.getCategory().getName() : null)
                .build();
    }

}