package com.example.backend.product.dto.dummyjson;

import java.util.List;

public record DummyJsonProductsResponse(
        List<DummyJsonProduct> products,
        int total,
        int skip,
        int limit
) {
}
