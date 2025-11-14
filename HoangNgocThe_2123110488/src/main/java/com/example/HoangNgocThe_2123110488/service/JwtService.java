package com.example.HoangNgocThe_2123110488.service;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.GrantedAuthority; // <-- Thêm import
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors; // <-- Thêm import

@Service
public class JwtService {

    private static final String SECRET_KEY = "YOUR_SECRET_KEY_SHOULD_BE_LONG_AND_SECURE_1234567890";
    private static final long EXPIRATION_TIME = 1000 * 60 * 60 * 24;

    private Key getSignKey() {
        return Keys.hmacShaKeyFor(SECRET_KEY.getBytes());
    }

    // =================================================================
    // === 🔻 THAY ĐỔI QUAN TRỌNG NHẤT NẰM Ở ĐÂY 🔻 ===
    // =================================================================

    // Sinh token mới từ UserDetails (chứa cả username và roles)
    public String generateToken(UserDetails userDetails) {
        Map<String, Object> claims = new HashMap<>();

        // Lấy danh sách quyền và thêm vào claims
        var authorities = userDetails.getAuthorities();
        claims.put("roles", authorities.stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList()));

        return buildToken(claims, userDetails.getUsername());
    }

    // (Tùy chọn) Giữ lại phương thức cũ nếu bạn cần tạo token chỉ từ username
    public String generateToken(String username) {
        return buildToken(new HashMap<>(), username);
    }

    // Tách logic xây dựng token ra một phương thức riêng cho gọn
    private String buildToken(Map<String, Object> extraClaims, String subject) {
        return Jwts.builder()
                .setClaims(extraClaims)
                .setSubject(subject)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(getSignKey(), SignatureAlgorithm.HS256)
                .compact();
    }
    // =================================================================
    // === 🔺 KẾT THÚC PHẦN THAY ĐỔI 🔺 ===
    // =================================================================

    // Lấy username từ token
    public String extractUsername(String token) {
        try {
            return extractClaim(token, Claims::getSubject);
        } catch (ExpiredJwtException e) {
            System.out.println("⚠️ Token hết hạn: " + e.getMessage());
            throw e;
        } catch (JwtException e) {
            System.out.println("⚠️ Token không hợp lệ: " + e.getMessage());
            throw e;
        }
    }

    // Kiểm tra token có hợp lệ không
    // Kiểm tra token có hợp lệ không
    public boolean isTokenValid(String token, UserDetails userDetails) {
        try {
            final String username = extractUsername(token);
            return (username.equals(userDetails.getUsername()) && !isTokenExpired(token));
        } catch (JwtException e) {
            System.out.println("⚠️ Token không hợp lệ: " + e.getMessage());
            return false;
        }
    }

    // Kiểm tra token hết hạn
    private boolean isTokenExpired(String token) {
        try {
            return extractExpiration(token).before(new Date());
        } catch (JwtException e) {
            // Handle other exceptions if needed
            return true;
        }
    }

    private Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    private <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSignKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}