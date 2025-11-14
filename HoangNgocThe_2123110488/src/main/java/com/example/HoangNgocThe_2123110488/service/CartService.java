package com.example.HoangNgocThe_2123110488.service;

import com.example.HoangNgocThe_2123110488.dto.AddToCartDto;
import com.example.HoangNgocThe_2123110488.dto.CartDto;
import com.example.HoangNgocThe_2123110488.dto.UpdateCartItemDto;

public interface CartService {
    CartDto getCartByUsername(String username);
    CartDto addProductToCart(String username, AddToCartDto addToCartDto);
    CartDto updateItemQuantity(String username, Long cartItemId, UpdateCartItemDto updateDto);
    void removeItemFromCart(String username, Long cartItemId);
    void clearCart(String username);
}