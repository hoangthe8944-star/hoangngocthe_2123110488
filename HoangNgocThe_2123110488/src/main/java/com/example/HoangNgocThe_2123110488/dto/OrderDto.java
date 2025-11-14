package com.example.HoangNgocThe_2123110488.dto;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class OrderDto {
    private Long id;
    private LocalDateTime orderDate;
    private String shippingAddress;
    private String notes;
    private String status;
    private BigDecimal totalPrice;
    private List<OrderDetailDto> orderDetails;
}