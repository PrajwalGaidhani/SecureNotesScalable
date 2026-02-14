package com.scalablesecurenote.simpleuserservice.models;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name="user_preferance")
public class UserPreferance extends BaseEntity  {

    private boolean DarkMode;
    private boolean Notifications;


}
