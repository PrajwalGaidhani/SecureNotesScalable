package com.scalablesecurenote.simpleuserservice.models;

import lombok.Data;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.Date;
import java.util.HashSet;
import java.util.Set;

@Entity
@Getter @Setter
@Table(name = "users")
public class User extends BaseEntity {

    @Column(unique = true)
    private String username;
    @Column(nullable = false)
    private String password_hash;
    @Column(unique = true, nullable = false)
    private String email;

   // Account status
    private boolean enabled=true;
    private boolean accountNonLocked=true;
    private boolean accountNonExpired=true;
    private boolean credentialsNonExpired=true;
    private LocalDate accountExpirationDate;
    private LocalDate credentialExpirationDate;

    //2FA
    private boolean twoFactorEnabeled=false;
    private String singupMethod;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(name = "user_roles",
            joinColumns = @JoinColumn(name = "user_id"),
            inverseJoinColumns = @JoinColumn(name = "role_id"))
    private Set<Role> roles=new HashSet<>();
}
