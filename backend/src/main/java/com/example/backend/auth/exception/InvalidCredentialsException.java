package com.example.backend.auth.exception;

// @ResponseStatus sorgt dafür, dass Spring bei dieser Exception den HTTP Status setzt (hier 401)
// Später kann das durch einen Global Error Handler ersetzt oder erweitert werden
public class InvalidCredentialsException extends RuntimeException {
    public InvalidCredentialsException() {
        //wird erst mit global Error Handler angezeigt
      super("Invalid email or password");
    }
}
