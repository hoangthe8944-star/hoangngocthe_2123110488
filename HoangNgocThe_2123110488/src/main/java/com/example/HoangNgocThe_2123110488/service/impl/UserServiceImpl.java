package com.example.HoangNgocThe_2123110488.service.impl;

import com.example.HoangNgocThe_2123110488.dto.*;
import com.example.HoangNgocThe_2123110488.entity.User;
import com.example.HoangNgocThe_2123110488.repository.UserRepository;
import com.example.HoangNgocThe_2123110488.service.JwtService;
import com.example.HoangNgocThe_2123110488.service.UserService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public UserServiceImpl(UserRepository userRepository,
                           PasswordEncoder passwordEncoder,
                           JwtService jwtService,
                           AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
    }

    // ✅ Đăng ký người dùng (USER hoặc ADMIN)
    @Override
    public String register(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return "Email đã tồn tại!";
        }

        if (request.getUsername() == null || request.getUsername().trim().isEmpty()) {
            return "Username không được để trống!";
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhoneNumber());
        user.setAddress(request.getAddress());

        // ✅ Cho phép request set role, nếu null thì mặc định là USER
        user.setRole(request.getRole() != null ? request.getRole().toUpperCase() : "ROLE_USER");

        userRepository.save(user);
        return "Đăng ký thành công!";
    }

    // ✅ Đăng nhập
    @Override
    public AuthenticationResponse login(LoginRequest request) {
        // 1️⃣ Xác thực email & password
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        // 2️⃣ Tìm user theo email
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 3️⃣ Sinh JWT token
        String token = jwtService.generateToken(user.getUsername());

        // 4️⃣ Chuẩn bị response trả về
        UserResponse userResponse = new UserResponse();
        userResponse.setId(user.getId());
        userResponse.setUsername(user.getUsername());
        userResponse.setName(user.getName());
        userResponse.setEmail(user.getEmail());
        userResponse.setPhone(user.getPhone());
        userResponse.setAddress(user.getAddress());
        userResponse.setRole(user.getRole()); // ✅ cần thiết để admin kiểm tra role

        return new AuthenticationResponse(token, userResponse);
    }

    // ✅ Các hàm CRUD còn lại
    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public UserDto getUserById(Long id) {
        return userRepository.findById(id)
                .map(u -> new UserDto(
                        u.getId(), u.getName(), u.getUsername(), u.getEmail(),
                        null, u.getPhone(), u.getAddress(), u.getRole()))
                .orElse(null);
    }

    @Override
    public UserDto createUser(UserDto userDto) {
        if (userDto.getEmail() == null || userDto.getPassword() == null || userDto.getUsername() == null) {
            throw new IllegalArgumentException("Email, Username và Password là bắt buộc");
        }

        User user = new User();
        user.setName(userDto.getName());
        user.setEmail(userDto.getEmail());
        user.setUsername(userDto.getUsername());
        user.setPassword(passwordEncoder.encode(userDto.getPassword()));
        user.setPhone(userDto.getPhone());
        user.setAddress(userDto.getAddress());
        user.setRole(userDto.getRole() != null ? userDto.getRole() : "ROLE_USER");

        User saved = userRepository.save(user);
        return new UserDto(saved.getId(), saved.getName(), saved.getUsername(), saved.getEmail(),
                null, saved.getPhone(), saved.getAddress(), saved.getRole());
    }

    @Override
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    @Override
    public UserDto updateUser(Long id, UserDto userDto) {
        Optional<User> opt = userRepository.findById(id);
        if (opt.isEmpty()) return null;
        User user = opt.get();

        user.setName(userDto.getName());
        user.setEmail(userDto.getEmail());
        user.setUsername(userDto.getUsername());
        user.setPhone(userDto.getPhone());
        if (userDto.getPassword() != null) {
            user.setPassword(passwordEncoder.encode(userDto.getPassword()));
        }

        userRepository.save(user);
        return userDto;
    }
}
