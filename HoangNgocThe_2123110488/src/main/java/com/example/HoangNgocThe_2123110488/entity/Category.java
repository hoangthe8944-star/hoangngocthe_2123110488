package com.example.HoangNgocThe_2123110488.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.Set; // Dùng Set để tránh trùng lặp

@Entity
@Table(name = "categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    private String description;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id")
    private Category parent;

    // Quan trọng: 'fetch = FetchType.EAGER' để khi tải cha, tải luôn các con
    // Điều này cần thiết cho việc duyệt đệ quy một cách dễ dàng
    @OneToMany(mappedBy = "parent", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private Set<Category> children;
}