package com.scalablesecurenote.simpleuserservice.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.Set;
import java.util.UUID;

@Getter
@Setter
public class UserResponse {
    private UUID id;
    private String username;
    private String email;
    private Set<String> roles;
    private boolean enabled;
}
