package com.example.HoangNgocThe_2123110488.service;

import com.example.HoangNgocThe_2123110488.dto.OrderDto;
import com.example.HoangNgocThe_2123110488.entity.Order;
import com.example.HoangNgocThe_2123110488.entity.OrderStatus;

import java.util.List;
import java.util.Optional;

public interface OrderService {
    // Tạo đơn hàng từ giỏ hàng của người dùng
    OrderDto createOrderFromCart(String username);

    // Lấy lịch sử đơn hàng của người dùng
    List<OrderDto> getOrdersByUsername(String username);

    // Lấy chi tiết một đơn hàng cụ thể (đảm bảo đúng chủ sở hữu)
    OrderDto getOrderByIdAndUsername(Long orderId, String username);

    Order createPendingOrderFromCart(String username, String momoOrderId);

    void confirmMomoPayment(String momoOrderId);

}