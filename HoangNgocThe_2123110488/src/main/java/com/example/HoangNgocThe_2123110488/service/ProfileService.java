package com.example.HoangNgocThe_2123110488.service;

import com.example.HoangNgocThe_2123110488.dto.*;

public interface ProfileService {
    UserResponse getProfile(String username);
    UserResponse updateProfile(String username, UpdateProfileRequest request);
    String changePassword(String username, ChangePasswordRequest request);
}
