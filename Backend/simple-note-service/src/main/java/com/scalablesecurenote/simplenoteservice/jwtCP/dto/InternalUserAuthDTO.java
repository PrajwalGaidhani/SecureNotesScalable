package com.scalablesecurenote.simplenoteservice.jwtCP.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.Set;
import java.util.UUID;

@Getter
@Setter
public class InternalUserAuthDTO {
    private UUID id;
    private String email;
    private String passwordHash;
    private boolean enabled;
    private boolean accountNonLocked;
    private boolean accountNonExpired;
    private boolean credentialsNonExpired;
    private Set<String> roles;
}
