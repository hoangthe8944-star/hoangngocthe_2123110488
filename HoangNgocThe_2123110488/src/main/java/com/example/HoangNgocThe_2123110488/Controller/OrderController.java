package com.example.HoangNgocThe_2123110488.Controller;

import com.example.HoangNgocThe_2123110488.dto.OrderDto;
import com.example.HoangNgocThe_2123110488.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders") // Endpoint cho người dùng đã đăng nhập
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    // Lấy tất cả các đơn hàng của người dùng hiện tại
    @GetMapping
    public ResponseEntity<List<OrderDto>> getMyOrders(Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(orderService.getOrdersByUsername(username));
    }

    // Lấy chi tiết một đơn hàng cụ thể
    @GetMapping("/{id}")
    public ResponseEntity<OrderDto> getMyOrderById(@PathVariable Long id, Authentication authentication) {
        String username = authentication.getName();
        try {
            return ResponseEntity.ok(orderService.getOrderByIdAndUsername(id, username));
        } catch (SecurityException e) {
            return ResponseEntity.status(403).build(); // Forbidden
        }
    }
}