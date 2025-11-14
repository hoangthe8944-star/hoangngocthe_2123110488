package com.example.HoangNgocThe_2123110488.repository;

import com.example.HoangNgocThe_2123110488.entity.Order;
import com.example.HoangNgocThe_2123110488.entity.OrderStatus;
import com.example.HoangNgocThe_2123110488.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.List; // Thêm import này nếu bạn có phương thức tìm theo username

// Đảm bảo đây là một INTERFACE, không phải CLASS
public interface OrderRepository extends JpaRepository<Order, Long> {

    Optional<Order> findByMomoOrderIdAndStatus(String momoOrderId, OrderStatus status);

    List<Order> findByUser(User user);
}