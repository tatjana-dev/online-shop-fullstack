package com.example.backend.order.dto;

import com.example.backend.order.entity.OrderStatus;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record OrderResponse(
        Long id,
        String status,
        Instant createdAt,
        BigDecimal totalPrice,
        List<OrderItemResponse> items,
        ShippingAddressResponse shippingAddress,
        String paymentMethod
) {
}
