package com.example.HoangNgocThe_2123110488.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AddToCartDto {
    @NotNull
    private Long productId;

    @Min(value = 1)
    private int quantity;
}