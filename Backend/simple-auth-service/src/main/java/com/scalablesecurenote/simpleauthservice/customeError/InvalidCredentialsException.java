package com.scalablesecurenote.simpleauthservice.customeError;

public class InvalidCredentialsException extends RuntimeException {
    public InvalidCredentialsException(String message) {
        super(message);
    }
}