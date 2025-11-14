package com.example.HoangNgocThe_2123110488.service.impl;

import com.example.HoangNgocThe_2123110488.entity.User;
import com.example.HoangNgocThe_2123110488.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
public class UserDetailsServiceimpl implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    /**
     * Hàm này được Spring Security tự động gọi khi người dùng đăng nhập.
     * Nó sẽ tìm user trong database và chuyển đổi sang đối tượng UserDetails.
     */
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

        // Tìm user trong cơ sở dữ liệu
        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException("Không tìm thấy người dùng: " + username));

        // Tạo quyền (role) cho user
        GrantedAuthority authority = new SimpleGrantedAuthority(user.getRole());

        // Trả về đối tượng UserDetails mà Spring Security hiểu được
        return new org.springframework.security.core.userdetails.User(
                user.getUsername(),
                user.getPassword(),
                Collections.singleton(authority)
        );
    }
}
