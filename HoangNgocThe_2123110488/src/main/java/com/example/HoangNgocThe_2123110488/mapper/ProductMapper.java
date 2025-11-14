package com.example.HoangNgocThe_2123110488.mapper;

import com.example.HoangNgocThe_2123110488.dto.ProductDto;
import com.example.HoangNgocThe_2123110488.entity.Product;

public class ProductMapper {

    /**
     * Chuyển đổi từ Product Entity sang Product DTO.
     * Dùng để trả dữ liệu ra cho client.
     */
    public static ProductDto toDto(Product product) {
        if (product == null) {
            return null;
        }

        return ProductDto.builder()
                .id(product.getId())
                .name(product.getName())
                .brand(product.getBrand()) // <-- Bổ sung brand
                .description(product.getDescription())
                .price(product.getPrice()) // <-- Giữ nguyên kiểu BigDecimal
                .quantity(product.getQuantity()) // <-- Sửa quality -> quantity
                .imageUrl(product.getImageUrl()) // <-- Đổi image -> imageUrl
                .categoryId(product.getCategory() != null ? product.getCategory().getId() : null) // <-- Lấy categoryId
                .categoryName(product.getCategory() != null ? product.getCategory().getName() : null) // <-- Bổ sung categoryName
                .build();
    }

    /**
     * Chuyển đổi từ Product DTO sang Product Entity.
     * Dùng khi nhận dữ liệu từ client (ví dụ: khi tạo mới hoặc cập nhật sản phẩm).
     */
    public static Product toEntity(ProductDto productDto) {
        if (productDto == null) {
            return null;
        }

        return Product.builder()
                .id(productDto.getId()) // <-- Quan trọng cho việc cập nhật
                .name(productDto.getName())
                .brand(productDto.getBrand()) // <-- Bổ sung brand
                .description(productDto.getDescription())
                .price(productDto.getPrice()) // <-- Giữ nguyên kiểu BigDecimal
                .quantity(productDto.getQuantity()) // <-- Sửa quality -> quantity
                .imageUrl(productDto.getImageUrl()) // <-- Đổi image -> imageUrl
                // Lưu ý: Chúng ta không set Category object ở đây.
                // Việc này sẽ do Service Layer đảm nhiệm (tìm Category từ categoryId).
                .build();
    }
}