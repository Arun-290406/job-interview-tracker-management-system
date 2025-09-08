package com.examly.springapp.controller;

import com.examly.springapp.entity.User;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.service.UserService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class UserController {


    @Autowired
    UserService user_service;

    @GetMapping("//fetchuserdata")
    public List<User> fetchuserdata() {
        return user_service.fetchuserdetails();
    }

    @PostMapping("/insertuserdata")
    public User insertUserData(@RequestBody User data) {
        return user_service.insertUserDetails(data);
    }

    @PutMapping("/updateuserdata/{id}")
    public String updateUserByPreferences(@RequestBody User data, @PathVariable int id) {
        return user_service.updateUserRecords(data,id);
    }

    @DeleteMapping("/deleteuserdata/{id}")
    public String deleteUserById(@PathVariable int id) {
        return user_service.deleteUserRecords(id);
    }
}
