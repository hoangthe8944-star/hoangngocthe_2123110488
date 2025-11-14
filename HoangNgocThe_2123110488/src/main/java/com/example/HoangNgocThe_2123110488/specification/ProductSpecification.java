package com.example.HoangNgocThe_2123110488.specification;

import com.example.HoangNgocThe_2123110488.entity.Product;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.util.StringUtils;

import java.math.BigDecimal;
import java.util.List;

/**
 * Lớp này chứa các "mảnh" truy vấn có thể tái sử dụng để lọc Product.
 * Mỗi phương thức static trả về một đối tượng Specification, đại diện cho một điều kiện WHERE.
 */
public class ProductSpecification {

    /**
     * Tạo điều kiện để lọc sản phẩm có category ID nằm trong một danh sách cho trước.
     * Đây là điều kiện cốt lõi cho việc lọc theo danh mục cha-con.
     *
     * @param categoryIds Danh sách ID của các danh mục cần lọc.
     * @return Specification tương ứng với mệnh đề "WHERE category.id IN (...)".
     */
    public static Specification<Product> hasCategoryIn(List<Long> categoryIds) {
        return (root, query, criteriaBuilder) -> {
            // Nếu danh sách ID rỗng hoặc null, không áp dụng điều kiện này
            if (categoryIds == null || categoryIds.isEmpty()) {
                return criteriaBuilder.conjunction(); // Tương đương với một điều kiện luôn đúng (WHERE 1=1)
            }
            // Trả về điều kiện 'WHERE category.id IN (danh_sach_ids)'
            return root.get("category").get("id").in(categoryIds);
        };
    }

    /**
     * (Tùy chọn - Mở rộng) Tạo điều kiện tìm kiếm theo từ khóa trong tên hoặc mô tả sản phẩm.
     *
     * @param keyword Từ khóa cần tìm.
     * @return Specification tương ứng với mệnh đề "WHERE name LIKE '%keyword%' OR description LIKE '%keyword%'".
     */
    public static Specification<Product> hasKeyword(String keyword) {
        return (root, query, criteriaBuilder) -> {
            if (!StringUtils.hasText(keyword)) {
                return criteriaBuilder.conjunction();
            }
            String likePattern = "%" + keyword.toLowerCase() + "%";
            return criteriaBuilder.or(
                    criteriaBuilder.like(criteriaBuilder.lower(root.get("name")), likePattern),
                    criteriaBuilder.like(criteriaBuilder.lower(root.get("description")), likePattern)
            );
        };
    }

    /**
     * (Tùy chọn - Mở rộng) Tạo điều kiện lọc sản phẩm trong một khoảng giá.
     *
     * @param minPrice Giá thấp nhất.
     * @param maxPrice Giá cao nhất.
     * @return Specification tương ứng.
     */
    public static Specification<Product> hasPriceBetween(BigDecimal minPrice, BigDecimal maxPrice) {
        return (root, query, criteriaBuilder) -> {
            if (minPrice == null && maxPrice == null) {
                return criteriaBuilder.conjunction();
            }
            if (minPrice != null && maxPrice != null) {
                return criteriaBuilder.between(root.get("price"), minPrice, maxPrice);
            }
            if (minPrice != null) {
                return criteriaBuilder.greaterThanOrEqualTo(root.get("price"), minPrice);
            }
            return criteriaBuilder.lessThanOrEqualTo(root.get("price"), maxPrice);
        };
    }
}