package com.example.backend.auth;

public record LoginResponse(
        String token,
        Long id,
        String firstName,
        String lastName,
        String email) {
}
