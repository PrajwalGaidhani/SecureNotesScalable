package com.scalablesecurenote.simplenoteservice.error;

public class NoteNotFoundException extends Throwable {
    public NoteNotFoundException(String message) {
        super(message);
    }

}
