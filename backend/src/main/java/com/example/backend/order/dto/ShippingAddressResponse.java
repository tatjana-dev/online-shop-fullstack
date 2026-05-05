package com.example.backend.order.dto;

import jakarta.validation.constraints.NotBlank;

public record ShippingAddressResponse(
        String shippingStreet,
        String shippingCity,
        String shippingZipCode,
        String shippingCountry
) {
}
