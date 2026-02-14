package com.scalablesecurenote.simpleauthservice.customeError;

public class AccountStateException extends RuntimeException {
    public AccountStateException(String message) {
        super(message);
    }
}
