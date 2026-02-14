package com.scalablesecurenote.simplenoteservice.error;

public class NoteOwnershipException extends RuntimeException {
    public NoteOwnershipException(String message) {
        super(message);
    }
}