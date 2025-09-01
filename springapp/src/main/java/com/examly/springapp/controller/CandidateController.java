package com.examly.springapp.controller;

import com.examly.springapp.entity.Candidate;
import com.examly.springapp.repository.CandidateRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class CandidateController {

    private final CandidateRepository candidateRepository;

    public CandidateController(CandidateRepository candidateRepository) {
        this.candidateRepository = candidateRepository;
    }

    @GetMapping
    public List<Candidate> getAllCandidates() {
        return candidateRepository.findAll();
    }

    @GetMapping("/fetchcandidatedata")
    public Candidate getCandidateById(@PathVariable Long id) {
        return candidateRepository.findById(id).orElseThrow();
    }

    @PostMapping("/insertcandidatedata")
    public Candidate createCandidate(@RequestBody Candidate candidate) {
        return candidateRepository.save(candidate);
    }

    @PutMapping("/updatecandidatedata/{id}")
    public Candidate updateCandidate(@PathVariable Long id, @RequestBody Candidate candidate) {
        candidate.setId(Math.toIntExact(id));
        return candidateRepository.save(candidate);
    }

    @DeleteMapping("/deletecandidatedata/{id}")
    public void deleteCandidate(@PathVariable Long id) {
        candidateRepository.deleteById(id);
    }
}
