package com.example.backend.user.dto;

//dto
public record UserResponse(
        Long id,
        String firstName,
        String lastName,
        String email
) {
}
