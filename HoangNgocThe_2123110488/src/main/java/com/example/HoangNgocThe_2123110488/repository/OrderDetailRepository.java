package com.example.HoangNgocThe_2123110488.repository;

import com.example.HoangNgocThe_2123110488.entity.OrderDetail;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderDetailRepository extends JpaRepository<OrderDetail, Long> {
    // Thường không cần phương thức tùy chỉnh ở đây
}