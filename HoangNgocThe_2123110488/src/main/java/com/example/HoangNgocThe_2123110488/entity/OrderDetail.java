package com.example.HoangNgocThe_2123110488.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;

@Entity
@Table(name = "order_details")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderDetail {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Đơn hàng sở hữu OrderDetail
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    /**
     * Product có thể bị xóa (soft delete),
     * nên để nullable = true và đặt ON DELETE SET NULL trong DB.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id")
    private Product product;

    // Số lượng khách đặt
    @Column(nullable = false)
    private int quantity;

    // Giá tại thời điểm đặt hàng
    @Column(name = "price_at_purchase", nullable = false, precision = 10, scale = 2)
    private BigDecimal priceAtPurchase;

    // Dữ liệu snapshot — không phụ thuộc Product

    @Column(nullable = false)
    private String productName;

    @Column(nullable = false)
    private String productBrand;

    @Column(nullable = false, length = 1000)
    private String productImage;
}
