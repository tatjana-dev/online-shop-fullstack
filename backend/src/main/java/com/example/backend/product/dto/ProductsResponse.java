package com.example.backend.product.dto;

import java.util.List;

public record ProductsResponse(
        List<ProductResponse> products,
        int total
) {

}
