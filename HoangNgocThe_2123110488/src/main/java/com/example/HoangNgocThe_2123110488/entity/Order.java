package com.example.HoangNgocThe_2123110488.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders") // "order" là từ khóa của SQL, nên dùng "orders"
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Đơn hàng này của User nào
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private LocalDateTime orderDate; // Ngày đặt hàng

    @Column(nullable = false, length = 255)
    private String shippingAddress; // Địa chỉ giao hàng

    @Column(nullable = false, length = 20)
    private String phoneNumber; // Số điện thoại người nhận

    @Column(length = 255)
    private String notes; // Ghi chú của khách hàng

    @Column(nullable = false)
    private BigDecimal totalPrice; // Tổng giá trị đơn hàng

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private OrderStatus status; // Trạng thái đơn hàng (PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED)
    
    @Column(name = "momo_order_id", unique = true) // Đảm bảo mã này là duy nhất
    private String momoOrderId;

    // Một Đơn hàng có nhiều Chi tiết đơn hàng
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderDetail> orderDetails = new ArrayList<>();

}