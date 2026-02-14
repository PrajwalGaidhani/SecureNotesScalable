package com.scalablesecurenote.simpleauthservice.service;

import com.scalablesecurenote.simpleauthservice.dto.CreateUserRequest;
import com.scalablesecurenote.simpleauthservice.dto.CreateUserResponse;
import com.scalablesecurenote.simpleauthservice.dto.InternalUserAuthDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Component
@RequiredArgsConstructor
public class UserServiceClient {

    private final WebClient webClient =
            WebClient.create("http://localhost:8080/users");

    public InternalUserAuthDTO getUserForAuthByEmail(String email) {
        return webClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/internal/auth/by-email")
                        .queryParam("email", email)
                        .build())
                .retrieve()
                .bodyToMono(InternalUserAuthDTO.class)
                .block();
    }

    public CreateUserResponse createUser(CreateUserRequest request) {

            return webClient.post()
                    .uri(uriBuilder -> uriBuilder.path("/signup").build())
                    .bodyValue(request)
                    .retrieve().bodyToMono(CreateUserResponse.class).block();
    }

}
