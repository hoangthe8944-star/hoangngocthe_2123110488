package com.example.HoangNgocThe_2123110488.repository;

import com.example.HoangNgocThe_2123110488.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor; // <-- Bước 1: Thêm import này
import org.springframework.stereotype.Repository;

import java.math.BigDecimal; // <-- Sửa Double -> BigDecimal cho nhất quán
import java.util.List;

@Repository
// Bước 2: Thêm kế thừa JpaSpecificationExecutor<Product>
public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {

    // --- CÁC PHƯƠNG THỨC TRUY VẤN TÙY CHỈNH CỦA BẠN (GIỮ NGUYÊN) ---
    // Chúng vẫn hữu ích cho các trường hợp đơn giản.
    // Lưu ý: Đã sửa Double thành BigDecimal để đồng bộ với Entity.

    // 1. Tìm theo tên gần đúng
    List<Product> findByNameContainingIgnoreCase(String name);

    // 2. Tìm theo khoảng giá
    List<Product> findByPriceBetween(BigDecimal minPrice, BigDecimal maxPrice);

    // 3. Tìm theo category id
    List<Product> findByCategoryId(Long categoryId);

    // 4. Sắp xếp theo giá tăng dần
    List<Product> findAllByOrderByPriceAsc();

    // 5. Tìm theo brand
    List<Product> findByBrand(String brand);

}