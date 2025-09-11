package com.examly.springapp.controller;

import com.examly.springapp.entity.User;
import com.examly.springapp.service.UserService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
public class UserController {


    @Autowired
    UserService user_service;

    @GetMapping("/user")
    public List<User> fetchuserdata() {
        return user_service.fetchuserdetails();
    }

    @PostMapping("/user")
    public User insertUserData(@RequestBody User data) {
        return user_service.insertUserDetails(data);
    }

    @PutMapping("/user/{id}")
    public String updateUserByPreferences(@RequestBody User data, @PathVariable int id) {
        return user_service.updateUserRecords(data,id);
    }

    @DeleteMapping("/user/{id}")
    public String deleteUserById(@PathVariable int id) {
        return user_service.deleteUserRecords(id);
    }
}
