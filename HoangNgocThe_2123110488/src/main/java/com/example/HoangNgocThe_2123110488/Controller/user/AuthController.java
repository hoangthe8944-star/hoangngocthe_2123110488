package com.example.HoangNgocThe_2123110488.Controller.user;

import com.example.HoangNgocThe_2123110488.dto.AuthenticationResponse;
import com.example.HoangNgocThe_2123110488.dto.LoginRequest;
import com.example.HoangNgocThe_2123110488.dto.RegisterRequest;
import com.example.HoangNgocThe_2123110488.service.UserService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterRequest request) {
        String result = userService.register(request);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthenticationResponse> login(@RequestBody LoginRequest request) {
        AuthenticationResponse auth = userService.login(request);
        return ResponseEntity.ok(auth);
    }

    @PostMapping("/logout")
    public ResponseEntity<String> logout() {
        // FE chỉ cần xoá token, JWT không có cơ chế invalidation mặc định
        return ResponseEntity.ok("Logged out successfully");
    }
}
