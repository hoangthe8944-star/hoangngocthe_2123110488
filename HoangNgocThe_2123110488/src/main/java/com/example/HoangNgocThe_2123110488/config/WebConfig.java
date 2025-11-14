package com.example.HoangNgocThe_2123110488.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    /**
     * Cấu hình CORS cho toàn bộ ứng dụng.
     */
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:3000")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }

    /**
     * Cấu hình để phục vụ các file tĩnh (hình ảnh).
     */
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Thư mục vật lý trên máy, tạo trước nếu chưa có
        String uploadDir = "uploads/"; // hoặc "uploads/" nếu muốn để trong project

        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:" + uploadDir);
    }
}
