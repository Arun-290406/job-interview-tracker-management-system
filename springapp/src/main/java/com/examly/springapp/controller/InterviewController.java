package com.examly.springapp.controller;

import com.examly.springapp.entity.Interview;
import com.examly.springapp.repository.InterviewRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class InterviewController {

    private final InterviewRepository interviewRepository;

    public InterviewController(InterviewRepository interviewRepository) {
        this.interviewRepository = interviewRepository;
    }

    @GetMapping("/fetchinterviewdata")
    public List<Interview> getAllInterviews() {
        return interviewRepository.findAll();
    }

    @GetMapping("/fetchinterviewdata/{id}")
    public Interview getInterviewById(@PathVariable Long id) {
        return interviewRepository.findById(id).orElseThrow();
    }

    @PostMapping("/insertinterviewdata")
    public Interview createInterview(@RequestBody Interview interview) {
        return interviewRepository.save(interview);
    }

    @PutMapping("/updateinterviewdata/{id}")
    public Interview updateInterview(@PathVariable Long id, @RequestBody Interview interview) {
        interview.setId(Math.toIntExact(id));
        return interviewRepository.save(interview);
    }

    @DeleteMapping("/deleteinterviewdata/{id}")
    public void deleteInterview(@PathVariable Long id) {
        interviewRepository.deleteById(id);
    }
}
