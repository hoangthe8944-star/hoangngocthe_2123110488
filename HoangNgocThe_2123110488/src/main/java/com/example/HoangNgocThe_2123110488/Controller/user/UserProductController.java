package com.example.HoangNgocThe_2123110488.Controller.user;

import com.example.HoangNgocThe_2123110488.dto.ProductDto;
import com.example.HoangNgocThe_2123110488.entity.Product;
import com.example.HoangNgocThe_2123110488.service.ProductService;
import lombok.RequiredArgsConstructor;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class UserProductController {

    // 1. Chỉ inject Service, không bao giờ inject Repository vào Controller
    private final ProductService productService;

    /**
     * Endpoint mạnh mẽ để lấy và lọc sản phẩm với phân trang.
     * Đây là endpoint duy nhất người dùng cần để xem sản phẩm.
     */
    @GetMapping
    public ResponseEntity<Page<ProductDto>> getFilteredProducts(
            @RequestParam(required = false) Long categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        // 2. Tạo đối tượng Pageable để phân trang
        Pageable pageable = PageRequest.of(page, size);

        // 3. Gọi phương thức filter của Service
        // Phương thức này đã xử lý logic phức tạp của việc lọc theo danh mục cha-con
        Page<ProductDto> productPage = productService.filterProducts(categoryId, pageable);

        // 4. Luôn trả về DTO, không bao giờ trả về Entity
        return ResponseEntity.ok(productPage);
    }

    // ✅ API: tìm kiếm sản phẩm theo từ khóa gần đúng
    @GetMapping("/search")
    public ResponseEntity<List<ProductDto>> searchProducts(@RequestParam String keyword) {
        List<ProductDto> productDtos = productService.searchProducts(keyword);
        return ResponseEntity.ok(productDtos);
    }

    /**
     * Endpoint để lấy chi tiết một sản phẩm theo ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<ProductDto> getProductById(@PathVariable Long id) {
        ProductDto productDto = productService.getById(id);
        return ResponseEntity.ok(productDto);
    }
}