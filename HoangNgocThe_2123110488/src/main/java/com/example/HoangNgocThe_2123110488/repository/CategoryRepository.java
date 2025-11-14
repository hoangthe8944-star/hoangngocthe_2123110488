package com.example.HoangNgocThe_2123110488.repository;

import com.example.HoangNgocThe_2123110488.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    boolean existsByName(String name);
    Optional<Category> findByName(String name);
    
    // Thêm phương thức này để tìm các category gốc
    List<Category> findByParentIsNull(); 
}