package com.example.HoangNgocThe_2123110488.service;

import java.util.List;
import java.util.Optional;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Service;

import com.example.HoangNgocThe_2123110488.entity.User;
import com.example.HoangNgocThe_2123110488.repository.UserRepository;

@Service("customUserDetailsService")
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String usernameOrEmail) throws UsernameNotFoundException {
        Optional<User> opt = userRepository.findByUsername(usernameOrEmail);
        if (opt.isEmpty()) {
            opt = userRepository.findByEmail(usernameOrEmail);
        }
        User u = opt.orElseThrow(() -> new UsernameNotFoundException("User not found: " + usernameOrEmail));

        // Map role thành SimpleGrantedAuthority
        List<SimpleGrantedAuthority> authorities = List.of(
                new SimpleGrantedAuthority(u.getRole()) // ví dụ: ROLE_USER, ROLE_ADMIN
        );

        return org.springframework.security.core.userdetails.User
                .withUsername(u.getUsername())
                .password(u.getPassword())
                .authorities(authorities)
                .accountLocked(false)
                .disabled(false)
                .build();
    }
}
