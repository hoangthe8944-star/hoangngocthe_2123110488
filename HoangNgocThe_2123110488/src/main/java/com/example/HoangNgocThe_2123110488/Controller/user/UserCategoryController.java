package com.example.HoangNgocThe_2123110488.Controller.user;

import com.example.HoangNgocThe_2123110488.dto.CategoryDto;
import com.example.HoangNgocThe_2123110488.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/categories") // <-- Đường dẫn dành cho User
@RequiredArgsConstructor
public class UserCategoryController {

    private final CategoryService categoryService;

    /**
     * Lấy tất cả danh mục (dưới dạng cây) để hiển thị cho người dùng.
     */
    @GetMapping
    public ResponseEntity<List<CategoryDto>> getAll() {
        return ResponseEntity.ok(categoryService.getAll());
    }

    /**
     * Lấy chi tiết một danh mục theo ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<CategoryDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(categoryService.getById(id));
    }
}