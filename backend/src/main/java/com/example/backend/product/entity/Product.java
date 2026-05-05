package com.example.backend.product.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;
    private String description;

    @Column(nullable = false)
    private BigDecimal price;
    private BigDecimal discountPercentage;
    private BigDecimal rating;

    @Column(nullable = false)
    private Integer stock;

    private String brand;

    @Column(nullable = false)
    private String categoryName;

    @Column(nullable = false)
    private String categorySlug;

    @Column(nullable = false)
    private String thumbnail;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProductImage> images = new ArrayList<>();

    private String availabilityStatus;
    private String shippingInformation;
    private String returnPolicy;
    private String warrantyInformation;
    private Integer reviewCount;

    protected Product() {
    }

    public Product(String title, String description, BigDecimal price, BigDecimal discountPercentage, BigDecimal rating, Integer stock, String brand, String categoryName, String categorySlug, String thumbnail, String availabilityStatus, String shippingInformation, String warrantyInformation, String returnPolicy, Integer reviewCount ) {
        this.title = title;
        this.description = description;
        this.price = price;
        this.discountPercentage = discountPercentage;
        this.rating = rating;
        this.stock = stock;
        this.brand = brand;
        this.categoryName = categoryName;
        this.categorySlug = categorySlug;
        this.thumbnail = thumbnail;
        this.availabilityStatus = availabilityStatus;
        this.shippingInformation = shippingInformation;
        this.warrantyInformation = warrantyInformation;
        this.returnPolicy = returnPolicy;
        this.reviewCount = reviewCount;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public BigDecimal getDiscountPercentage() {
        return discountPercentage;
    }

    public BigDecimal getRating() {
        return rating;
    }

    public Integer getStock() {
        return stock;
    }

    public String getBrand() {
        return brand;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public String getCategorySlug() {
        return categorySlug;
    }

    public String getThumbnail() {
        return thumbnail;
    }

    public Integer getReviewCount() {
        return reviewCount;
    }

    public String getReturnPolicy() {
        return returnPolicy;
    }

    public String getAvailabilityStatus() {
        return availabilityStatus;
    }

    public String getShippingInformation() {
        return shippingInformation;
    }

    public String getWarrantyInformation() {
        return warrantyInformation;
    }

    public void addImage(ProductImage image) {
        images.add(image);
        image.setProduct(this);
    }

    public List<ProductImage> getImages() {
        return images;
    }
}
