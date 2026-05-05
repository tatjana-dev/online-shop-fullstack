package com.example.backend.order;

import com.example.backend.common.exception.ResourceNotFoundException;
import com.example.backend.order.dto.CreateOrderRequest;
import com.example.backend.order.dto.OrderItemResponse;
import com.example.backend.order.dto.OrderResponse;
import com.example.backend.order.dto.ShippingAddressResponse;
import com.example.backend.order.entity.Order;
import com.example.backend.order.entity.OrderItem;
import com.example.backend.order.repository.OrderRepository;
import com.example.backend.product.entity.Product;
import com.example.backend.product.repository.ProductRepository;
import com.example.backend.user.entity.User;
import com.example.backend.user.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public OrderService(OrderRepository orderRepository, UserRepository userRepository, ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    @Transactional
    public OrderResponse createOrder(Long userId, CreateOrderRequest orderRequest){

        //User holen
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        //Order erstellen
        Order order = new Order(
                user,
                orderRequest.shippingAddress().shippingStreet(),
                orderRequest.shippingAddress().shippingCity(),
                orderRequest.shippingAddress().shippingZipCode(),
                orderRequest.shippingAddress().shippingCountry(),
                orderRequest.paymentMethod());

        //Items hinzufügen
        orderRequest.items().forEach(orderItemRequest -> {
            Product product = productRepository.findById(orderItemRequest.productId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

            OrderItem orderItem = new OrderItem(product, orderItemRequest.quantity());
            order.addItem(orderItem);
        });

        //respository save
        Order savedOrderEntity = orderRepository.save(order);

        //OrderResponse erstellen
        return this.mapToOrderResponse(savedOrderEntity);
    }

    public List<OrderResponse> getOrdersByUserId(Long userId){
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(order -> this.mapToOrderResponse(order))
                .toList();
    }

    private OrderItemResponse mapToOrderItemResponse(OrderItem orderItem){
        return new OrderItemResponse(
                orderItem.getProduct().getId(),
                orderItem.getProductName(),
                orderItem.getUnitPrice(),
                orderItem.getQuantity(),
                orderItem.getLineTotal(),
                orderItem.getThumbnail()
        );
    }

    private OrderResponse mapToOrderResponse(Order orderEntity){

        List<OrderItemResponse> orderItemResponses = new ArrayList<>();

        orderEntity.getItems().forEach(item -> {
            orderItemResponses.add(this.mapToOrderItemResponse(item));
                });

        ShippingAddressResponse shippingAddressResponse = new ShippingAddressResponse(
                orderEntity.getShippingStreet(),
                orderEntity.getShippingCity(),
                orderEntity.getShippingZipCode(),
                orderEntity.getShippingCountry()
        );

        return new OrderResponse(
                orderEntity.getId(),
                orderEntity.getOrderStatus().name(),
                orderEntity.getCreatedAt(),
                orderEntity.getTotalPrice(),
                orderItemResponses,
                shippingAddressResponse,
                orderEntity.getPaymentMethod()
        );
    }
}
