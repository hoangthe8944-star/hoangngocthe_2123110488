package com.example.HoangNgocThe_2123110488.Controller.admin;

import com.example.HoangNgocThe_2123110488.dto.AuthenticationResponse;
import com.example.HoangNgocThe_2123110488.dto.LoginRequest;
import com.example.HoangNgocThe_2123110488.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/auth")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AdminAuthController {

    private final UserService userService;

    public AdminAuthController(UserService userService) {
        this.userService = userService;
    }

    // ✅ Chỉ cho phép ADMIN login
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        AuthenticationResponse auth = userService.login(request);

        // ⚠️ Kiểm tra quyền admin
        if (!"ADMIN".equalsIgnoreCase(auth.getUser().getRole())) {
            return ResponseEntity.status(403).body("Bạn không có quyền truy cập trang quản trị!");
        }

        return ResponseEntity.ok(auth);
    }
}
