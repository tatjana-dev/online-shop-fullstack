package com.example.backend.product.dto.dummyjson;

import java.math.BigDecimal;
import java.util.List;

public record DummyJsonProduct(
        Long id,
        String title,
        String description,
        BigDecimal price,
        BigDecimal discountPercentage,
        BigDecimal rating,
        Integer stock,
        String brand,
        String category,
        String thumbnail,
        List<String> images,
        String availabilityStatus,
        String shippingInformation,
        String warrantyInformation,
        String returnPolicy,
        List<Object> reviews
) {
}
