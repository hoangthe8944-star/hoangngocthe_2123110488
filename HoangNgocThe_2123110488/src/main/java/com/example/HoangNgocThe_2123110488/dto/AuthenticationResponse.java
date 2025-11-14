package com.example.HoangNgocThe_2123110488.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Thông tin trả về sau khi login:
 * {
 *   "token":"....",
 *   "user": { id, username, name, email, phone, address }
 * }
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthenticationResponse {
    private String token;
    private UserResponse user; // hoặc UserDto nếu bạn đã có
}
