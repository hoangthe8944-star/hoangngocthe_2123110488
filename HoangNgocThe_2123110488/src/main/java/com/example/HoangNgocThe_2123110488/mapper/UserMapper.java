package com.example.HoangNgocThe_2123110488.mapper;

import com.example.HoangNgocThe_2123110488.entity.User;
import com.example.HoangNgocThe_2123110488.dto.UserDto;
import org.springframework.security.crypto.password.PasswordEncoder;

public class UserMapper {

    public static UserDto toDTO(User entity) {
        if (entity == null) return null;
        return UserDto.builder()
                .id(entity.getId())
                .username(entity.getUsername())
                .email(entity.getEmail())
                .role(entity.getRole())
                .name(entity.getName())
                .phone(entity.getPhone())
                .address(entity.getAddress())
                .build();
    }

    public static User toEntity(UserDto dto, PasswordEncoder encoder) {
        if (dto == null) return null;
        User user = User.builder()
                .id(dto.getId())
                .username(dto.getUsername())
                .email(dto.getEmail())
                .role(dto.getRole())
                .name(dto.getName())
                .phone(dto.getPhone())
                .address(dto.getAddress())
                .build();

        if (dto.getPassword() != null) {
            user.setPassword(encoder.encode(dto.getPassword()));
        }

        return user;
    }
}
