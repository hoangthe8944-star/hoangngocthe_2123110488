package com.example.HoangNgocThe_2123110488.dto;

import jakarta.validation.constraints.Min;
import lombok.Data;

@Data
public class UpdateCartItemDto {
    @Min(value = 1)
    private int quantity;
}