package com.example.backend.order;


import com.example.backend.order.dto.CreateOrderRequest;
import com.example.backend.order.dto.OrderResponse;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public OrderResponse placeOrder(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody CreateOrderRequest createOrderRequest) {

        Long userId = Long.parseLong(jwt.getSubject());
        return this.orderService.createOrder(userId, createOrderRequest);
    }

    @GetMapping("/my")
    public List<OrderResponse> getMyOrders(@AuthenticationPrincipal Jwt jwt){
        Long userId = Long.parseLong(jwt.getSubject());

        return this.orderService.getOrdersByUserId(userId);
    }
}
