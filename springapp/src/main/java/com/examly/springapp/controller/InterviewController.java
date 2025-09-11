package com.examly.springapp.controller;

import com.examly.springapp.entity.Interview;
import com.examly.springapp.service.InterviewService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
public class InterviewController {

    @Autowired
    InterviewService interview_service;

    @GetMapping("/interview")
    public List<Interview> fetchinterviewdata() {
        return interview_service.fetchinterviewdetails();
    }

    @PostMapping("/interview")
    public Interview insertInterviewData(@RequestBody Interview data) {
        return interview_service.insertInterviewDetails(data);
    }

    @PutMapping("/interview/{id}")
    public String updateInterviewByPreferences(@RequestBody Interview data, @PathVariable int id) {
        return interview_service.updateInterviewRecords(data,id);
    }

    @DeleteMapping("/interview/{id}")
    public String deleteInterviewById(@PathVariable int id) {
        return interview_service.deleteInterviewRecords(id);
    }
}
