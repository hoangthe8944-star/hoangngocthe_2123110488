package com.example.HoangNgocThe_2123110488.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String username;
    private String password;
    private String name;
    private String email;
    private String address;
    private String phoneNumber;
    private String role;
}
