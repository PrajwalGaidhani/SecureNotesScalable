package com.scalablesecurenote.simpleuserservice.service;

import com.scalablesecurenote.simpleuserservice.dto.CreateUserRequest;
import com.scalablesecurenote.simpleuserservice.dto.InternalUserAuthDTO;
import com.scalablesecurenote.simpleuserservice.dto.UserResponse;


public interface UserService {
    UserResponse createUser(CreateUserRequest request);
    InternalUserAuthDTO loadUserForAuth(String email);
}
