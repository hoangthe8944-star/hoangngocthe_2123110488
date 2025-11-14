package com.example.HoangNgocThe_2123110488.Controller.user;

import com.example.HoangNgocThe_2123110488.dto.UserDto;
import com.example.HoangNgocThe_2123110488.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class UserProfileController {

    private final UserService userService;

    @Autowired
    public UserProfileController(UserService userService) {
        this.userService = userService;
    }

    // ✅ Ai cũng có thể truy cập để xem thông tin cơ bản
    @GetMapping("/{id}")
    public UserDto getUserProfile(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    // ✅ Chỉ user đã đăng nhập mới được cập nhật
    @PutMapping("/{id}")
    public UserDto updateProfile(@PathVariable Long id, @RequestBody UserDto userDTO) {
        return userService.updateUser(id, userDTO);
    }
}
