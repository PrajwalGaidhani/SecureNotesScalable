package com.scalablesecurenote.simpleuserservice.controller;

import com.scalablesecurenote.simpleuserservice.dto.CreateUserRequest;
import com.scalablesecurenote.simpleuserservice.dto.InternalUserAuthDTO;
import com.scalablesecurenote.simpleuserservice.dto.UserResponse;
import com.scalablesecurenote.simpleuserservice.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    // Public signup
    @PostMapping(value = "/signup")
    public UserResponse create(@RequestBody CreateUserRequest request) {
        return userService.createUser(request);
    }

    // INTERNAL – Auth Service only
    @GetMapping("/internal/auth/by-email")
    public InternalUserAuthDTO loadForAuth(@RequestParam String email) {
        return userService.loadUserForAuth(email);
    }
}
