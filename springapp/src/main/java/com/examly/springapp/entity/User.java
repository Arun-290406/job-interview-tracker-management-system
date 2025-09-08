package com.examly.springapp.entity;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.Data;


@Entity
@Table(name = "users")
@Data
public class User {

    @Id
    private int  id;
    private String username;
    private String email;
    private String passwordHash;
    private String role;
    private boolean isActive;
    private boolean emailVerified;
    private String createdDate;
    private String lastLogin;
    private int profileCompletionPercentage;

    


    
}
