package com.scalablesecurenote.simpleauthservice.service;

import com.scalablesecurenote.simpleauthservice.customeError.InvalidCredentialsException;
import com.scalablesecurenote.simpleauthservice.dto.CreateUserRequest;
import com.scalablesecurenote.simpleauthservice.dto.CreateUserResponse;
import com.scalablesecurenote.simpleauthservice.dto.InternalUserAuthDTO;
import com.scalablesecurenote.simpleauthservice.dto.LoginResponse;
import com.scalablesecurenote.simpleauthservice.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserServiceClient userServiceClient;
    private final PasswordEncoder passwordEncoder;
    private final AccountStateValidator accountStateValidator;
    private final JwtTokenProvider jwtTokenProvider;

    public LoginResponse login(String email, String rawPassword) {

         InternalUserAuthDTO user = userServiceClient.getUserForAuthByEmail(email);

        // 🔒 Account validation
        accountStateValidator.validate(user);

        // 🔐 Password check
        if (!passwordEncoder.matches(rawPassword, user.getPasswordHash())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        // 🔜 JWT generation next
        String accessToken= jwtTokenProvider.generateAccessToken(user);
        log.info("Generated JWT: {}", accessToken);
        return new LoginResponse(
                "login successful",
                accessToken
        );

    }

    public CreateUserResponse signup(CreateUserRequest request) {
        String encodedPassword=passwordEncoder.encode(request.getPassword());
        request.setPassword(encodedPassword);
        return userServiceClient.createUser(request);
    }
}
