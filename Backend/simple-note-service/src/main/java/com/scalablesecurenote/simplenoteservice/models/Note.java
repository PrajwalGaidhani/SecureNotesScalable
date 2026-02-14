package com.scalablesecurenote.simplenoteservice.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "notes", indexes = @Index(name = "idx_owner_email", columnList = "ownerEmail"))
public class Note extends BaseEntity{


    @Lob
    private String content;

    private String ownerEmail;

}
