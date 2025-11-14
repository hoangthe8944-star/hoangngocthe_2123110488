package com.example.HoangNgocThe_2123110488.service.impl;

// --- CÁC IMPORT CẦN THIẾT ---
import com.example.HoangNgocThe_2123110488.dto.ProductDto;
import com.example.HoangNgocThe_2123110488.entity.Category;
import com.example.HoangNgocThe_2123110488.entity.Product;
import com.example.HoangNgocThe_2123110488.exceptions.ResourceNotFoundException;
import com.example.HoangNgocThe_2123110488.mapper.ProductMapper;
import com.example.HoangNgocThe_2123110488.repository.CategoryRepository;
import com.example.HoangNgocThe_2123110488.repository.ProductRepository;
import com.example.HoangNgocThe_2123110488.service.ProductService;
import com.example.HoangNgocThe_2123110488.specification.ProductSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class ProductServiceimpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    // Đường dẫn tĩnh đến thư mục lưu trữ file
    private final Path storageFolder = Paths.get("D:/uploads");

    // Khởi tạo thư mục khi Spring tạo Bean này
    // Lưu ý: Cần @PostConstruct hoặc thực hiện trong constructor nếu bạn inject
    // Path.
    // Cách đơn giản là kiểm tra và tạo thư mục trong hàm storeFile.

    // --- CÁC PHƯƠNG THỨC CRUD CƠ BẢN ---

    @Override
    @Transactional(readOnly = true)
    public Page<ProductDto> getAll(Pageable pageable) {
        return productRepository.findAll(pageable).map(ProductMapper::toDto);
    }

    @Override
    @Transactional(readOnly = true)
    public ProductDto getById(Long id) {
        return productRepository.findById(id)
                .map(ProductMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
    }

    @Override
    @Transactional
    public ProductDto create(ProductDto productDto, MultipartFile imageFile) {
        // 1. Xử lý lưu file ảnh và lấy về tên file duy nhất
        String generatedFilename = storeFile(imageFile);
        productDto.setImageUrl(generatedFilename); // Cập nhật DTO với tên file

        // 2. Chuyển DTO thành Entity
        Product product = ProductMapper.toEntity(productDto);

        // 3. Tìm và gán Category
        Category category = categoryRepository.findById(productDto.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Category not found with id: " + productDto.getCategoryId()));
        product.setCategory(category);

        // 4. Lưu vào DB và trả về DTO
        Product savedProduct = productRepository.save(product);
        return ProductMapper.toDto(savedProduct);
    }

    @Override
    @Transactional
    public ProductDto update(Long id, ProductDto productDto, MultipartFile imageFile) {
        // 1. Tìm product đang có trong DB
        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        // 2. Nếu có file ảnh mới, lưu file và cập nhật tên file
        if (imageFile != null && !imageFile.isEmpty()) {
            // (Tùy chọn) Xóa file ảnh cũ ở đây nếu cần
            // deleteFile(existingProduct.getImageUrl());
            String generatedFilename = storeFile(imageFile);
            existingProduct.setImageUrl(generatedFilename);
        }

        // 3. Cập nhật các trường thông tin khác từ DTO
        existingProduct.setName(productDto.getName());
        existingProduct.setBrand(productDto.getBrand());
        existingProduct.setDescription(productDto.getDescription());
        existingProduct.setPrice(productDto.getPrice());
        existingProduct.setQuantity(productDto.getQuantity());

        // 4. Cập nhật category nếu có thay đổi
        if (productDto.getCategoryId() != null
                && !productDto.getCategoryId().equals(existingProduct.getCategory().getId())) {
            Category category = categoryRepository.findById(productDto.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Category not found with id: " + productDto.getCategoryId()));
            existingProduct.setCategory(category);
        }

        // 5. Lưu lại và trả về DTO
        Product updatedProduct = productRepository.save(existingProduct);
        return ProductMapper.toDto(updatedProduct);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        // (Tùy chọn) Trước khi xóa, nên xóa file ảnh liên quan
        productRepository.findById(id).ifPresent(product -> {
            deleteFile(product.getImageUrl());
        });

        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product not found with id: " + id);
        }
        productRepository.deleteById(id);
    }

    // --- CÁC PHƯƠNG THỨC HELPER VÀ LỌC NÂNG CAO ---

    private String storeFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            return null; // Không có file để lưu
        }
        try {
            // Đảm bảo thư mục tồn tại
            Files.createDirectories(this.storageFolder);
            // Tạo tên file duy nhất để tránh ghi đè
            String filename = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path destinationFile = this.storageFolder.resolve(Paths.get(filename)).normalize().toAbsolutePath();

            try (InputStream inputStream = file.getInputStream()) {
                Files.copy(inputStream, destinationFile, StandardCopyOption.REPLACE_EXISTING);
            }
            return filename; // Trả về tên file đã lưu
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file.", e);
        }
    }

    private void deleteFile(String filename) {
        if (filename == null || filename.isEmpty())
            return;
        try {
            Path filePath = this.storageFolder.resolve(filename);
            Files.deleteIfExists(filePath);
        } catch (IOException e) {
            System.err.println("Failed to delete file: " + filename + ". Error: " + e.getMessage());
        }
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ProductDto> filterProducts(Long categoryId, Pageable pageable) {
        // ... logic lọc sản phẩm giữ nguyên ...
        List<Long> allCategoryIds = new ArrayList<>();
        if (categoryId != null) {
            Category parentCategory = categoryRepository.findById(categoryId)
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

            Set<Long> idsSet = new HashSet<>();
            getAllSubCategoryIds(parentCategory, idsSet);
            allCategoryIds.addAll(idsSet);
        }
        Specification<Product> spec = Specification.where(ProductSpecification.hasCategoryIn(allCategoryIds));
        return productRepository.findAll(spec, pageable).map(ProductMapper::toDto);
    }

    private void getAllSubCategoryIds(Category category, Set<Long> categoryIds) {
        // ... logic đệ quy giữ nguyên ...
        categoryIds.add(category.getId());
        if (category.getChildren() != null && !category.getChildren().isEmpty()) {
            for (Category child : category.getChildren()) {
                getAllSubCategoryIds(child, categoryIds);
            }
        }
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductDto> searchProducts(String keyword) { // <-- SỬA LẠI: Trả về List<ProductDto>
        // 1. Tìm danh sách các Entity Product
        List<Product> products = productRepository.findByNameContainingIgnoreCase(keyword);

        // 2. Dùng Stream và Mapper để chuyển đổi từng Product thành ProductDto
        return products.stream()
                .map(ProductMapper::toDto) // Hoặc .map(product -> ProductMapper.toDto(product))
                .toList(); // Hoặc .collect(Collectors.toList())
    }
}