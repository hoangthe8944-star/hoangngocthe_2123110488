package com.example.HoangNgocThe_2123110488.dto;

import lombok.Data;

@Data
public class UpdateProfileRequest {
    private String name;
    private String email;
    private String phone;
    private String address;
}
