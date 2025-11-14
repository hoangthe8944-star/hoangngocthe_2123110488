package com.example.HoangNgocThe_2123110488.repository;

import com.example.HoangNgocThe_2123110488.entity.Cart;
import com.example.HoangNgocThe_2123110488.entity.CartItem;
import com.example.HoangNgocThe_2123110488.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    // Tìm một mục trong giỏ hàng dựa trên giỏ hàng và sản phẩm
    // Rất hữu ích để kiểm tra xem sản phẩm đã có trong giỏ chưa
    Optional<CartItem> findByCartAndProduct(Cart cart, Product product);
}
