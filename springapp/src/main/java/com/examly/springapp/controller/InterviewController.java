package com.examly.springapp.controller;

import com.examly.springapp.entity.Interview;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.InterviewRepository;
import com.examly.springapp.service.InterviewService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class InterviewController {

    @Autowired
    InterviewService interview_service;

    @GetMapping("//fetchinterviewdata")
    public List<Interview> fetchinterviewdata() {
        return interview_service.fetchinterviewdetails();
    }

    @PostMapping("/insertinterviewdata")
    public Interview insertInterviewData(@RequestBody Interview data) {
        return interview_service.insertInterviewDetails(data);
    }

    @PutMapping("/updateinterviewdata/{id}")
    public String updateInterviewByPreferences(@RequestBody Interview data, @PathVariable int id) {
        return interview_service.updateInterviewRecords(data,id);
    }

    @DeleteMapping("/deleteinterviewdata/{id}")
    public String deleteInterviewById(@PathVariable int id) {
        return interview_service.deleteInterviewRecords(id);
    }
}
