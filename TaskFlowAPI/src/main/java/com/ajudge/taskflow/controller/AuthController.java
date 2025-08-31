package com.ajudge.taskflow.controller;

import com.ajudge.taskflow.dto.RegistrationRequest;
import com.ajudge.taskflow.model.User;
import com.ajudge.taskflow.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegistrationRequest registrationRequest) {
        User savedUser = userService.registerUser(registrationRequest);
        return ResponseEntity.ok(Map.of(
                "message", "User registration successful.",
                "userId", savedUser.getId(),
                "username", savedUser.getUsername()
        ));
    }

    // formLogin miatt nem kell login végpont :)

    @PostMapping("/logout")
    public ResponseEntity<?> logoutUser(HttpServletRequest request, HttpServletResponse response) {
        // ilyen végpontot is csinál a spring sec, a logika ezért nem kell ide
        return ResponseEntity.ok().body(Map.of("message", "Logged out successfully"));
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        return ResponseEntity.ok(Map.of(
                "username", username,
                "authenticated", authentication.isAuthenticated(),
                "authorities", authentication.getAuthorities().toString()
        ));
    }
}