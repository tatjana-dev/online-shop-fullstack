package com.example.backend.order.entity;

import com.example.backend.user.entity.User;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OrderStatus orderStatus;

    @Column(nullable = false)
    private Instant createdAt;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal totalPrice;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();

    @Column(nullable = false)
    private String shippingStreet;

    @Column(nullable = false)
    private String shippingCity;

    @Column(nullable = false)
    private String shippingZipCode;

    @Column(nullable = false)
    private String shippingCountry;

    @Column(nullable = false)
    private String paymentMethod;

    protected Order() {}

    public Order(User user,
                 String shippingStreet,
                 String shippingCity,
                 String shippingZipCode,
                 String shippingCountry,
                 String paymentMethod) {
        this.user = user;
        this.orderStatus = OrderStatus.CREATED;
        this.createdAt = Instant.now();
        this.totalPrice = BigDecimal.ZERO;
        this.shippingStreet = shippingStreet;
        this.shippingCity = shippingCity;
        this.shippingZipCode = shippingZipCode;
        this.shippingCountry = shippingCountry;
        this.paymentMethod = paymentMethod;
    }

    public void addItem(OrderItem item){
        items.add(item);
        item.setOrder(this);
        this.totalPrice = this.totalPrice.add(item.getLineTotal());
    }

    public Long getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public OrderStatus getOrderStatus() {
        return orderStatus;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public BigDecimal getTotalPrice() {
        return totalPrice;
    }

    public List<OrderItem> getItems() {
        return items;
    }

    public String getShippingStreet() {
        return shippingStreet;
    }

    public String getShippingCity() {
        return shippingCity;
    }
    public String getShippingZipCode() {
        return shippingZipCode;
    }
    public String getShippingCountry() {
        return shippingCountry;
    }
    public String getPaymentMethod() {
        return paymentMethod;
    }

}
