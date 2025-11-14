package com.example.HoangNgocThe_2123110488.service;

import com.example.HoangNgocThe_2123110488.dto.ProductDto;
import com.example.HoangNgocThe_2123110488.entity.Product;

import java.util.List;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ProductService {

    Page<ProductDto> getAll(Pageable pageable);

    ProductDto getById(Long id);

    ProductDto create(ProductDto productDto, MultipartFile imageFile);

    ProductDto update(Long id, ProductDto productDto, MultipartFile imageFile);

    void delete(Long id);

    Page<ProductDto> filterProducts(Long categoryId, Pageable pageable);

    List<ProductDto> searchProducts(String keyword);
}