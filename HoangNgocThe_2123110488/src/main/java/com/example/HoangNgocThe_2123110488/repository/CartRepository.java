package com.example.HoangNgocThe_2123110488.repository;

import com.example.HoangNgocThe_2123110488.entity.Cart;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUserId(Long userId);
}