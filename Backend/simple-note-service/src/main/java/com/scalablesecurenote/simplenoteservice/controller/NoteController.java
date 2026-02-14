package com.scalablesecurenote.simplenoteservice.controller;

import com.scalablesecurenote.simplenoteservice.error.NoteNotFoundException;
import com.scalablesecurenote.simplenoteservice.models.Note;
import com.scalablesecurenote.simplenoteservice.service.NoteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
public class NoteController {

    private final NoteService noteService;

    @PostMapping
    public ResponseEntity<Note> cwreate(@RequestBody String content, Authentication authentication) {
        // authentication.getName() returns the 'principal' name (your email)
        return ResponseEntity.ok(noteService.createNote(content, authentication.getName()));
    }

    @GetMapping
    public ResponseEntity<List<Note>> getAllMyNotes(Authentication authentication) {
        return ResponseEntity.ok(noteService.getUserNotes(authentication.getName()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Note> update(@PathVariable UUID id,
                                       @RequestBody String content, 
                                       Authentication authentication) throws NoteNotFoundException {
        return ResponseEntity.ok(noteService.updateNote(id, content, authentication.getName()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id, Authentication authentication) {
        noteService.deleteNote(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }
}