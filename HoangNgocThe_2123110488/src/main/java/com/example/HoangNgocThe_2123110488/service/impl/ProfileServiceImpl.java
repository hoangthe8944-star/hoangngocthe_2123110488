package com.example.HoangNgocThe_2123110488.service.impl;

import com.example.HoangNgocThe_2123110488.dto.*;
import com.example.HoangNgocThe_2123110488.entity.User;
import com.example.HoangNgocThe_2123110488.repository.UserRepository;
import com.example.HoangNgocThe_2123110488.service.ProfileService;
import lombok.RequiredArgsConstructor;

import java.util.Optional;

import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProfileServiceImpl implements ProfileService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserResponse getProfile(String principal) {
        // Thử tìm bằng username trước
        Optional<User> opt = userRepository.findByUsername(principal);

        // Nếu không tìm thấy, thử bằng email
        if (opt.isEmpty()) {
            opt = userRepository.findByEmail(principal);
        }

        if (opt.isEmpty()) {
            throw new UsernameNotFoundException("User not found with username/email: " + principal);
        }

        User u = opt.get();
        UserResponse resp = new UserResponse();
        resp.setId(u.getId());
        resp.setUsername(u.getUsername());
        resp.setName(u.getName());
        resp.setEmail(u.getEmail());
        resp.setPhone(u.getPhone());
        resp.setAddress(u.getAddress());
        // nếu muốn thêm orders: resp.setOrders(...)

        return resp;
    }

    @Override
    public UserResponse updateProfile(String username, UpdateProfileRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setAddress(request.getAddress());
        userRepository.save(user);
        return toUserResponse(user);
    }

    @Override
    public String changePassword(String username, ChangePasswordRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(request.getOldPassword(), user.getPassword())) {
            throw new RuntimeException("Mật khẩu cũ không đúng");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
        return "Đổi mật khẩu thành công";
    }

    private UserResponse toUserResponse(User user) {
        UserResponse dto = new UserResponse();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setPhone(user.getPhone());
        dto.setAddress(user.getAddress());
        return dto;
    }
}
