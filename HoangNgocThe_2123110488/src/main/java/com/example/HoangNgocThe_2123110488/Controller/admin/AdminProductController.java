package com.example.HoangNgocThe_2123110488.Controller.admin;

import com.example.HoangNgocThe_2123110488.dto.ProductDto;
import com.example.HoangNgocThe_2123110488.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType; // <-- Thêm import này
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

@RestController
@RequestMapping("/api/admin/products")
@RequiredArgsConstructor
public class AdminProductController {

    private final ProductService productService;

    // Lấy tất cả sản phẩm (với Phân Trang)
    @GetMapping
    public ResponseEntity<Page<ProductDto>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(productService.getAll(pageable));
    }

    // Lấy sản phẩm theo ID
    @GetMapping("/{id}")
    public ResponseEntity<ProductDto> getById(@PathVariable Long id) {
        ProductDto productDto = productService.getById(id);
        return ResponseEntity.ok(productDto);
    }

    // Thêm sản phẩm mới
    // ✅ Gợi ý: Chỉ định rõ `consumes` là multipart/form-data
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ProductDto> create(
            @RequestPart("product") @Valid ProductDto productDto,
            @RequestPart(value = "imageFile", required = false) MultipartFile imageFile) {

        ProductDto createdProduct = productService.create(productDto, imageFile);

        URI location = ServletUriComponentsBuilder
                .fromCurrentRequest().path("/{id}")
                .buildAndExpand(createdProduct.getId()).toUri();

        return ResponseEntity.created(location).body(createdProduct);
    }

    // Cập nhật sản phẩm
    // ✅ Gợi ý: Chỉ định rõ `consumes` là multipart/form-data
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ProductDto> update(
            @PathVariable Long id,
            @RequestPart("product") @Valid ProductDto productDto,
            @RequestPart(value = "imageFile", required = false) MultipartFile imageFile) {

        ProductDto updatedProduct = productService.update(id, productDto, imageFile);
        return ResponseEntity.ok(updatedProduct);
    }

    // Xóa sản phẩm
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        productService.delete(id);
        return ResponseEntity.noContent().build();
    }
}