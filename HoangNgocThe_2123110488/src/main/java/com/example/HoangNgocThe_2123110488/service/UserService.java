package com.example.HoangNgocThe_2123110488.service;

import com.example.HoangNgocThe_2123110488.dto.UserDto;
import com.example.HoangNgocThe_2123110488.dto.AuthenticationResponse;
import com.example.HoangNgocThe_2123110488.dto.LoginRequest;
import com.example.HoangNgocThe_2123110488.dto.RegisterRequest;
import com.example.HoangNgocThe_2123110488.entity.User;

import java.util.List;

public interface UserService {

    String register(RegisterRequest request);

    AuthenticationResponse login(LoginRequest request);

    List<User> getAllUsers();

    UserDto getUserById(Long id);

    UserDto createUser(UserDto userDto);

    void deleteUser(Long id);

    UserDto updateUser(Long id, UserDto userDto);
}
