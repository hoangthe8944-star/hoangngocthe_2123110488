package com.example.HoangNgocThe_2123110488.service.impl;

import com.example.HoangNgocThe_2123110488.dto.*;
import com.example.HoangNgocThe_2123110488.entity.*;
import com.example.HoangNgocThe_2123110488.exceptions.ResourceNotFoundException;
import com.example.HoangNgocThe_2123110488.repository.*;
import com.example.HoangNgocThe_2123110488.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Override
    public CartDto getCartByUsername(String username) {
        User user = findUserByUsername(username);
        Cart cart = getOrCreateCart(user);
        return convertToCartDto(cart);
    }

    @Override
    public CartDto addProductToCart(String username, AddToCartDto addToCartDto) {
        User user = findUserByUsername(username);
        Cart cart = getOrCreateCart(user);
        Product product = productRepository.findById(addToCartDto.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        // Kiểm tra xem sản phẩm đã có trong giỏ hàng chưa
        cartItemRepository.findByCartAndProduct(cart, product)
                .ifPresentOrElse(
                        // Nếu có, tăng số lượng
                        item -> item.setQuantity(item.getQuantity() + addToCartDto.getQuantity()),
                        // Nếu chưa, tạo CartItem mới
                        () -> {
                            CartItem newItem = CartItem.builder()
                                    .cart(cart)
                                    .product(product)
                                    .quantity(addToCartDto.getQuantity())
                                    .build();
                            cart.getCartItems().add(newItem);
                        });

        return convertToCartDto(cartRepository.save(cart));
    }

    @Override
    public CartDto updateItemQuantity(String username, Long cartItemId, UpdateCartItemDto updateDto) {
        User user = findUserByUsername(username);
        Cart cart = getOrCreateCart(user);

        CartItem item = cart.getCartItems().stream()
                .filter(ci -> ci.getId().equals(cartItemId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        item.setQuantity(updateDto.getQuantity());
        return convertToCartDto(cartRepository.save(cart));
    }

    @Override
    public void removeItemFromCart(String username, Long cartItemId) {
        User user = findUserByUsername(username);
        Cart cart = getOrCreateCart(user);

        boolean removed = cart.getCartItems().removeIf(item -> item.getId().equals(cartItemId));
        if (!removed) {
            throw new ResourceNotFoundException("Cart item not found to remove");
        }
        cartRepository.save(cart);
    }

    @Override
    public void clearCart(String username) {
        User user = findUserByUsername(username);
        Cart cart = getOrCreateCart(user);
        cart.getCartItems().clear();
        cartRepository.save(cart);
    }

    // --- CÁC HÀM HELPER ---

    private User findUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private Cart getOrCreateCart(User user) {
        return cartRepository.findByUserId(user.getId())
                .orElseGet(() -> {
                    Cart newCart = Cart.builder().user(user).build();
                    return cartRepository.save(newCart);
                });
    }

    private CartDto convertToCartDto(Cart cart) {
        // Thêm dòng kiểm tra null
        List<CartItem> items = cart.getCartItems() == null ? new ArrayList<>() : cart.getCartItems();

        List<CartItemDto> itemDtos = items.stream() // Dùng biến 'items' đã được kiểm tra
                .map(this::convertToCartItemDto)
                .collect(Collectors.toList());
        BigDecimal totalPrice = itemDtos.stream()
                .map(item -> item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return CartDto.builder()
                .id(cart.getId())
                .cartItems(itemDtos)
                .totalPrice(totalPrice)
                .build();
    }

    private CartItemDto convertToCartItemDto(CartItem cartItem) {
        return CartItemDto.builder()
                .id(cartItem.getId())
                .productId(cartItem.getProduct().getId())
                .productName(cartItem.getProduct().getName())
                .imageUrl(cartItem.getProduct().getImageUrl())
                .price(cartItem.getProduct().getPrice())
                .quantity(cartItem.getQuantity())
                .build();
    }
}