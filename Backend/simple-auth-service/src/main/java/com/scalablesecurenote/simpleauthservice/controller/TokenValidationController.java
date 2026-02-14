package com.scalablesecurenote.simpleauthservice.controller;

import com.scalablesecurenote.simpleauthservice.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.HashMap;
import java.util.Map;

@Controller
@RequiredArgsConstructor
@RequestMapping("/auth")
public class TokenValidationController {

    private final JwtTokenProvider jwtTokenProvider;

    @GetMapping("/validate")
    public ResponseEntity<?> validate(Authentication authentication) {
        // If the token was invalid or missing, authentication is null.
        // Checking this prevents the NullPointerException!
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Invalid or expired token"));
        }

        // Now it is safe to access
        Map<String, String> response = new HashMap<>();
        response.put("email", authentication.getName());
        return ResponseEntity.ok(response);
    }
}