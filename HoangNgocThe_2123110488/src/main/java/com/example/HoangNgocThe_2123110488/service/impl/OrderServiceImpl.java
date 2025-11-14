package com.example.HoangNgocThe_2123110488.service.impl;

import com.example.HoangNgocThe_2123110488.dto.OrderDto;
import com.example.HoangNgocThe_2123110488.dto.OrderDetailDto;
import com.example.HoangNgocThe_2123110488.entity.*;
import com.example.HoangNgocThe_2123110488.exceptions.ResourceNotFoundException;
import com.example.HoangNgocThe_2123110488.repository.*;
import com.example.HoangNgocThe_2123110488.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final CartRepository cartRepository;

    // ========================= CREATE ORDER FROM CART =========================

    @Override
    @Transactional
    public OrderDto createOrderFromCart(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new IllegalStateException("Cart not found for user"));

        if (cart.getCartItems() == null || cart.getCartItems().isEmpty()) {
            throw new IllegalStateException("Cannot create order from an empty cart");
        }

        Order order = new Order();
        order.setUser(user);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus(OrderStatus.PROCESSING);
        order.setShippingAddress(user.getAddress());
        order.setPhoneNumber(user.getPhone());

        List<OrderDetail> orderDetails = cart.getCartItems().stream()
                .map(cartItem -> {
                    Product product = cartItem.getProduct();

                    OrderDetail detail = new OrderDetail();
                    detail.setOrder(order);
                    detail.setProduct(product);   // có thể NULL sau này nếu product bị xóa soft

                    detail.setQuantity(cartItem.getQuantity());

                    // SNAPSHOT — cực kỳ quan trọng
                    detail.setProductName(product.getName());
                    detail.setProductBrand(product.getBrand());
                    detail.setProductImage(product.getImageUrl());
                    detail.setPriceAtPurchase(product.getPrice());

                    return detail;
                })
                .collect(Collectors.toList());

        order.setOrderDetails(orderDetails);

        // Tổng tiền = sum(priceAtPurchase * quantity)
        BigDecimal totalPrice = orderDetails.stream()
                .map(d -> d.getPriceAtPurchase()
                        .multiply(BigDecimal.valueOf(d.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        order.setTotalPrice(totalPrice);

        Order savedOrder = orderRepository.save(order);

        // Clear cart
        cart.getCartItems().clear();
        cartRepository.save(cart);

        return convertToOrderDto(savedOrder);
    }

    // ========================= CREATE PENDING ORDER (MOMO) =========================

    @Override
    @Transactional
    public Order createPendingOrderFromCart(String username, String momoOrderId) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found with username: " + username));

        Cart cart = user.getCart();

        if (cart == null || cart.getCartItems().isEmpty()) {
            throw new RuntimeException("Cannot create order from empty cart.");
        }

        BigDecimal totalPrice = cart.getCartItems().stream()
                .map(ci -> ci.getProduct().getPrice()
                        .multiply(BigDecimal.valueOf(ci.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Order order = new Order();
        order.setUser(user);
        order.setMomoOrderId(momoOrderId);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus(OrderStatus.PENDING);
        order.setTotalPrice(totalPrice);
        order.setPhoneNumber(user.getPhone());
        order.setShippingAddress(user.getAddress());

        List<OrderDetail> orderDetails = cart.getCartItems().stream()
                .map(cartItem -> {
                    Product product = cartItem.getProduct();

                    OrderDetail detail = new OrderDetail();
                    detail.setOrder(order);
                    detail.setProduct(product);
                    detail.setQuantity(cartItem.getQuantity());

                    // Snapshot
                    detail.setProductName(product.getName());
                    detail.setProductBrand(product.getBrand());
                    detail.setProductImage(product.getImageUrl());
                    detail.setPriceAtPurchase(product.getPrice());

                    return detail;
                })
                .collect(Collectors.toList());

        order.setOrderDetails(orderDetails);

        return orderRepository.save(order);
    }

    // ========================= CONFIRM MOMO PAYMENT =========================

    @Override
    @Transactional
    public void confirmMomoPayment(String momoOrderId) {

        Order order = orderRepository
                .findByMomoOrderIdAndStatus(momoOrderId, OrderStatus.PENDING)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Không tìm thấy đơn hàng đang chờ thanh toán với mã: " + momoOrderId));

        order.setStatus(OrderStatus.PROCESSING);

        // Giảm số lượng sản phẩm trong kho
        for (OrderDetail detail : order.getOrderDetails()) {

            // Nếu product bị xóa soft -> không giảm kho
            if (detail.getProduct() == null) {
                continue;
            }

            Product product = detail.getProduct();
            int orderedQuantity = detail.getQuantity();

            if (product.getQuantity() < orderedQuantity) {
                throw new IllegalStateException(
                        "Sản phẩm " + product.getName() + " không đủ số lượng trong kho.");
            }

            product.setQuantity(product.getQuantity() - orderedQuantity);
        }
    }

    // ========================= QUERY ORDERS =========================

    @Override
    public List<OrderDto> getOrdersByUsername(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return orderRepository.findByUser(user).stream()
                .map(this::convertToOrderDto)
                .collect(Collectors.toList());
    }

    @Override
    public OrderDto getOrderByIdAndUsername(Long orderId, String username) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        if (!order.getUser().getUsername().equals(username)) {
            throw new SecurityException("User does not have permission to view this order");
        }

        return convertToOrderDto(order);
    }

    // ========================= DTO CONVERTERS =========================

    private OrderDto convertToOrderDto(Order order) {

        List<OrderDetailDto> detailDtos = order.getOrderDetails().stream()
                .map(this::convertToOrderDetailDto)
                .collect(Collectors.toList());

        return OrderDto.builder()
                .id(order.getId())
                .orderDate(order.getOrderDate())
                .shippingAddress(order.getShippingAddress())
                .notes(order.getNotes())
                .status(order.getStatus().name())
                .totalPrice(order.getTotalPrice())
                .orderDetails(detailDtos)
                .build();
    }

    private OrderDetailDto convertToOrderDetailDto(OrderDetail detail) {

        Long productId = detail.getProduct() != null
                ? detail.getProduct().getId()
                : null;

        return OrderDetailDto.builder()
                .productId(productId)
                .productName(detail.getProductName())
                .imageUrl(detail.getProductImage())
                .quantity(detail.getQuantity())
                .priceAtPurchase(detail.getPriceAtPurchase())
                .build();
    }
}
