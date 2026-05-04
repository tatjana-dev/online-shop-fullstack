package com.example.backend.product.dto.dummyjson;

import java.math.BigDecimal;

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
        String thumbnail
) {
}
