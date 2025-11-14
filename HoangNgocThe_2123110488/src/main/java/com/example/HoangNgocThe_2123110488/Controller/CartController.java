package com.example.HoangNgocThe_2123110488.Controller;

import com.example.HoangNgocThe_2123110488.dto.AddToCartDto;
import com.example.HoangNgocThe_2123110488.dto.CartDto;
import com.example.HoangNgocThe_2123110488.dto.UpdateCartItemDto;
import com.example.HoangNgocThe_2123110488.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart") // Endpoint dành cho người dùng đã đăng nhập
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    // Lấy giỏ hàng của người dùng hiện tại
    @GetMapping
    public ResponseEntity<CartDto> getMyCart(Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(cartService.getCartByUsername(username));
    }

    // Thêm một sản phẩm vào giỏ hàng
    @PostMapping("/items")
    public ResponseEntity<CartDto> addCartItem(@Valid @RequestBody AddToCartDto dto, Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(cartService.addProductToCart(username, dto));
    }

    // Cập nhật số lượng của một mục trong giỏ hàng
    @PutMapping("/items/{itemId}")
    public ResponseEntity<CartDto> updateCartItem(
            @PathVariable Long itemId,
            @Valid @RequestBody UpdateCartItemDto dto,
            Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(cartService.updateItemQuantity(username, itemId, dto));
    }

    // Xóa một mục khỏi giỏ hàng
    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<Void> removeCartItem(@PathVariable Long itemId, Authentication authentication) {
        String username = authentication.getName();
        cartService.removeItemFromCart(username, itemId);
        return ResponseEntity.noContent().build();
    }

    // Xóa toàn bộ giỏ hàng
    @DeleteMapping
    public ResponseEntity<Void> clearMyCart(Authentication authentication) {
        String username = authentication.getName();
        cartService.clearCart(username);
        return ResponseEntity.noContent().build();
    }
}