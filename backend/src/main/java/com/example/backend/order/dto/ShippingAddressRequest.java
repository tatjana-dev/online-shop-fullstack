package com.example.backend.order.dto;

import jakarta.validation.constraints.NotBlank;

public record ShippingAddressRequest(
        @NotBlank
        String shippingStreet,

        @NotBlank
        String shippingCity,

        @NotBlank
        String shippingZipCode,

        @NotBlank
        String shippingCountry
) {
}
