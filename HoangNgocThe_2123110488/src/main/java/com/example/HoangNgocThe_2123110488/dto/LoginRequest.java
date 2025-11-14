package com.example.HoangNgocThe_2123110488.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String username;
    private String password;
    private String email;
    private String role;
}
