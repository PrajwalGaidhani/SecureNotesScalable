package com.scalablesecurenote.simpleauthservice.service;

import com.scalablesecurenote.simpleauthservice.customeError.AccountStateException;
import com.scalablesecurenote.simpleauthservice.dto.InternalUserAuthDTO;
import org.springframework.stereotype.Component;

@Component
public class AccountStateValidator {

    public void validate(InternalUserAuthDTO user) {

        if (!user.isEnabled()) {
            throw new AccountStateException("Account is disabled");
        }

        if (!user.isAccountNonLocked()) {
            throw new AccountStateException("Account is locked");
        }

        if (!user.isAccountNonExpired()) {
            throw new AccountStateException("Account has expired");
        }

        if (!user.isCredentialsNonExpired()) {
            throw new AccountStateException("Credentials have expired");
        }
    }
}
