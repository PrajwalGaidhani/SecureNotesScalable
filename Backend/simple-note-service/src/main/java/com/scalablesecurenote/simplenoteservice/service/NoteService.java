package com.scalablesecurenote.simplenoteservice.service;

import com.scalablesecurenote.simplenoteservice.error.NoteNotFoundException;
import com.scalablesecurenote.simplenoteservice.error.NoteOwnershipException;
import com.scalablesecurenote.simplenoteservice.models.Note;
import com.scalablesecurenote.simplenoteservice.repository.NoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NoteService {

    private final NoteRepository noteRepository;

    public Note createNote(String content, String email) {
        Note note = new Note();
        note.setContent(content);
        note.setOwnerEmail(email); // Using email as the owner identifier
        return noteRepository.save(note);
    }

    public List<Note> getUserNotes(String email) {
        return noteRepository.findAllByOwnerEmailOrderByCreatedAtDesc(email);
    }

    public Note updateNote(UUID noteId, String newContent, String email) throws NoteNotFoundException {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new NoteNotFoundException("Note with ID " + noteId + " not found."));

        if (!note.getOwnerEmail().equals(email)) {
            throw new NoteOwnershipException("Access Denied: You do not own this note.");
        }

        note.setContent(newContent);
        return noteRepository.save(note);
    }

    public void deleteNote(UUID noteId, String email) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        if (!note.getOwnerEmail().equals(email)) {
            throw new RuntimeException("You are not authorized to delete this note");
        }

        noteRepository.delete(note);
    }
}