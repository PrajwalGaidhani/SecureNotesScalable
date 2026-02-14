package com.scalablesecurenote.simpleauthservice.controller;

import com.scalablesecurenote.simpleauthservice.dto.CreateUserRequest;
import com.scalablesecurenote.simpleauthservice.dto.LoginRequest;
import com.scalablesecurenote.simpleauthservice.dto.LoginResponse;
import com.scalablesecurenote.simpleauthservice.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody CreateUserRequest request) {
        log.info("Creating user: {}", request.getUsername());
        authService.signup(request);
        return ResponseEntity.ok("user created successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @RequestBody LoginRequest request
    ) {
        LoginResponse response = authService.login(request.getEmail(), request.getPassword());
        log.info(response.getAccessToken());
        return ResponseEntity.ok(
                response
        );
    }
}
