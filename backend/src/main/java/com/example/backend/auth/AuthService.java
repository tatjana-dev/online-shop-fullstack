package com.example.backend.auth;

import com.example.backend.auth.exception.InvalidCredentialsException;
import com.example.backend.auth.exception.UserAlreadyExistsException;
import com.example.backend.user.entity.User;
import com.example.backend.user.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;


@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest loginRequest) {
        //Überprüfung: User vorhanden?
        User user = userRepository.findByEmail(loginRequest.email())
                .orElseThrow(InvalidCredentialsException::new);


        //Passwortüberprüfung
        if(!passwordEncoder.matches(loginRequest.password(), user.getPassword())) {
            throw new InvalidCredentialsException();
        }

        String token = jwtService.generateToken(user);

        return new LoginResponse(
                token,
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail());
    }

    public RegisterResponse register(RegisterRequest registerRequest) {

        if (userRepository.findByEmail(registerRequest.email()).isPresent()) {
            throw new UserAlreadyExistsException();
        }

        String hashedPassword = passwordEncoder.encode(registerRequest.password());
        User user = new User(registerRequest.firstName(), registerRequest.lastName(), registerRequest.email(), hashedPassword);

        userRepository.save(user);

        return new RegisterResponse(
                user.getEmail(),
                "User registered successfully"
        );
    }


}
