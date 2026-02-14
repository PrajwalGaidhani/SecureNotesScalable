package com.scalablesecurenote.simpleuserservice.service;

import com.scalablesecurenote.simpleuserservice.models.Role;
import com.scalablesecurenote.simpleuserservice.models.User;
import com.scalablesecurenote.simpleuserservice.repositories.RoleRepository;
import com.scalablesecurenote.simpleuserservice.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Set;


@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;

    @Override
    public void run(String... args) {

        Role userRole = createRoleIfNotExists("USER");
        Role adminRole = createRoleIfNotExists("ADMIN");

        createAdminIfNotExists(
                "admin1@securenote.com",
                "admin",
                "admin",
                adminRole
        );

        createAdminIfNotExists(
                "admin2@securenote.com",
                "admin2",
                "admin2",
                adminRole
        );

        createAdminIfNotExists(
                "admin3@securenote.com",
                "admin3",
                "admin123",
                adminRole
        );
    }

    // ---------- helpers ----------

    private Role createRoleIfNotExists(String roleName) {
        return roleRepository.findByName(roleName)
                .orElseGet(() -> {
                    Role role = new Role();
                    role.setName(roleName);
                    return roleRepository.save(role);
                });

    }

    private void createAdminIfNotExists(
            String email,
            String username,
            String rawPassword,
            Role adminRole
    ) {
        if (userRepository.findByEmail(email).isEmpty()) {
            return;
        }

        User admin = new User();
        admin.setEmail(email);
        admin.setUsername(username);
        admin.setPassword_hash(rawPassword); // ❗ NOT ENCRYPTED
        admin.setRoles(Set.of(adminRole));

        admin.setEnabled(true);
        admin.setAccountNonLocked(true);
        admin.setAccountNonExpired(true);
        admin.setCredentialsNonExpired(true);

        admin.setSingupMethod("SYSTEM");

        userRepository.save(admin);
    }
}
