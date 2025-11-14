package com.example.HoangNgocThe_2123110488.dto;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;

@Data
@Builder
public class OrderDetailDto {
    private Long productId;
    private String productName;
    private String imageUrl;
    private int quantity;
    private BigDecimal price;
    private BigDecimal priceAtPurchase; // Giá tại thời điểm mua
}