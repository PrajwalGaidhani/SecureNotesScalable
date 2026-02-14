package com.scalablesecurenote.simpleuserservice.service;

import com.scalablesecurenote.simpleuserservice.dto.CreateUserRequest;
import com.scalablesecurenote.simpleuserservice.dto.InternalUserAuthDTO;
import com.scalablesecurenote.simpleuserservice.dto.UserResponse;
import com.scalablesecurenote.simpleuserservice.exception.UserNotFoundException;
import com.scalablesecurenote.simpleuserservice.models.Role;
import com.scalablesecurenote.simpleuserservice.models.User;
import com.scalablesecurenote.simpleuserservice.repositories.RoleRepository;
import com.scalablesecurenote.simpleuserservice.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;

    @Override
    public UserResponse createUser(CreateUserRequest req) {

        Role userRole = roleRepository.findByName("USER")
                .orElseThrow(() ->
                        new IllegalStateException("Default role USER not found")
                );

        User user = new User();
        user.setEmail(req.getEmail());
        user.setUsername(req.getUsername());
        user.setPassword_hash(req.getPassword());
        user.getRoles().add(userRole);
        userRepository.save(user);

        return mapToResponse(user);
    }


    @Override
    public InternalUserAuthDTO loadUserForAuth(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found with email "+email));

        InternalUserAuthDTO dto = new InternalUserAuthDTO();
        dto.setId(user.getId());
        dto.setEmail(user.getEmail());
        dto.setPasswordHash(user.getPassword_hash());
        dto.setEnabled(user.isEnabled());
        dto.setAccountNonLocked(user.isAccountNonLocked());
        dto.setAccountNonExpired(user.isAccountNonExpired());
        dto.setCredentialsNonExpired(user.isCredentialsNonExpired());

        dto.setRoles(
            user.getRoles().stream()
                .map(Role::getName)
                .collect(Collectors.toSet())
        );

        return dto;
    }

    private UserResponse mapToResponse(User user) {
        UserResponse res = new UserResponse();
        res.setId(user.getId());
        res.setEmail(user.getEmail());
        res.setEnabled(user.isEnabled());
        res.setRoles(
            user.getRoles().stream()
                .map(Role::getName)
                .collect(Collectors.toSet())
        );
        return res;
    }
}
