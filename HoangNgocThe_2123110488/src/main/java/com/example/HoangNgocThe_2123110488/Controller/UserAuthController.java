package com.example.HoangNgocThe_2123110488.Controller;

import com.example.HoangNgocThe_2123110488.dto.AuthenticationResponse;
import com.example.HoangNgocThe_2123110488.dto.LoginRequest;
import com.example.HoangNgocThe_2123110488.dto.RegisterRequest;
import com.example.HoangNgocThe_2123110488.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user/auth")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class UserAuthController {

    private final UserService userService;

    public UserAuthController(UserService userService) {
        this.userService = userService;
    }

    // ✅ API đăng ký user
    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterRequest request) {
        request.setRole("USER"); // mặc định role USER
        String result = userService.register(request);
        return ResponseEntity.ok(result);
    }

    // ✅ API đăng nhập user
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        AuthenticationResponse auth = userService.login(request);

        // ✅ Kiểm tra role hợp lệ
        if (auth.getUser() == null || !"USER".equalsIgnoreCase(auth.getUser().getRole())) {
            return ResponseEntity.status(403).body("Bạn không có quyền đăng nhập trang người dùng");
        }

        return ResponseEntity.ok(auth);
    }
}
