package com.example.backend.product.dto;

import java.math.BigDecimal;
import java.util.List;

public record ProductResponse(
        Long id,
        String title,
        String description,
        BigDecimal price,
        BigDecimal discountPercentage,
        BigDecimal rating,
        Integer stock,
        String brand,
        String categorySlug,
        String categoryName,
        String thumbnail,
        List<String> images,
        Integer reviewCount,
        String availabilityStatus,
        String shippingInformation,
        String warrantyInformation,
        String returnPolicy
) {
}
