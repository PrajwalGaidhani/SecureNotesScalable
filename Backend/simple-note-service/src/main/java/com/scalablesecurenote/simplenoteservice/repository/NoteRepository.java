package com.scalablesecurenote.simplenoteservice.repository;

import com.scalablesecurenote.simplenoteservice.models.Note;
import jdk.jfr.Registered;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

@Registered
public interface NoteRepository extends JpaRepository<Note, UUID> {
//    List<Note> findByOwnerEmail(String ownerEmail);
    List<Note> findAllByOwnerEmailOrderByCreatedAtDesc(String email);
}
