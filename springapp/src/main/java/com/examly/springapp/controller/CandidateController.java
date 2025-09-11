package com.examly.springapp.controller;

import com.examly.springapp.entity.Candidate;
import com.examly.springapp.service.CandidateService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api") 
public class CandidateController {

     @Autowired
    CandidateService candidate_service;

    @GetMapping("/candidate")
    public List<Candidate> fetchcandidatedata() {
        return candidate_service.fetchcandidatedetails();
    }

    @PostMapping("/candidate")
    public Candidate insertCandidateData(@RequestBody Candidate data) {
        return candidate_service.insertCandidateDetails(data);
    }

    @PutMapping("/candidate/{id}")
    public String updateCandidateByPreferences(@RequestBody Candidate data, @PathVariable int id) {
        return candidate_service.updateCandidateRecords(data,id);
    }

    @DeleteMapping("/candidate/{id}")
    public String deleteCandidateById(@PathVariable int id) {
        return candidate_service.deleteCandidateRecords(id);
    }
}
