package com.example.HoangNgocThe_2123110488.dto;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
public class CartDto {
    private Long id;
    private List<CartItemDto> cartItems;
    private BigDecimal totalPrice;
}