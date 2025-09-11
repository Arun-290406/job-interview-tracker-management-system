package com.examly.springapp.controller;

import com.examly.springapp.entity.Application;
import com.examly.springapp.service.ApplicationService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api") 
public class ApplicationController {
     @Autowired
    ApplicationService application_service;

    @GetMapping("/application")
    public List<Application> fetchapplicationdata() {
        return application_service.fetchapplicationdetails();
    }

    @PostMapping("/application")
    public Application insertApplicationData(@RequestBody Application data) {
        return application_service.insertApplicationDetails(data);
    }

    @PutMapping("/application/{id}")
    public String updateApplicationByPreferences(@RequestBody Application data, @PathVariable int id) {
        return application_service.updateApplicationRecords(data,id);
    }

    @DeleteMapping("/application/{id}")
    public String deleteApplicationById(@PathVariable int id) {
        return application_service.deleteApplicationRecords(id);
    }

    
}
