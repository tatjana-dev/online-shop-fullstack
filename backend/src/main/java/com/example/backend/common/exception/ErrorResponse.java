package com.example.backend.common.exception;
import java.util.List;

public record ErrorResponse(
        int status,
        String message,
        List<String> errors
) {
}
