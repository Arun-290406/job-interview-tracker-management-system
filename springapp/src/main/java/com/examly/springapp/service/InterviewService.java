package com.examly.springapp.service;

import com.examly.springapp.entity.Interview;
import com.examly.springapp.repository.InterviewRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class InterviewService {

    private final InterviewRepository interviewRepository;

    public InterviewService(InterviewRepository interviewRepository) {
        this.interviewRepository = interviewRepository;
    }
    public List<Interview> getAllInterviews() {
        return interviewRepository.findAll();
    }
    public Optional<Interview> getInterviewById(Long id) {
        return interviewRepository.findById(id);
    }
    public Interview createInterview(Interview interview) {
        return interviewRepository.save(interview);
    }
    public Interview updateInterview(Long id, Interview updatedInterview) {
        return interviewRepository.findById(id).map(interview -> {
            interview.setCandidateName(updatedInterview.getCandidateName());
            interview.setInterviewerName(updatedInterview.getInterviewerName());
            interview.setInterviewType(updatedInterview.getInterviewType());
            interview.setStatus(updatedInterview.getStatus());
            interview.setScheduledAt(updatedInterview.getScheduledAt());
            interview.setFeedback(updatedInterview.getFeedback());
            return interviewRepository.save(interview);
        }).orElseThrow(() -> new RuntimeException("Interview not found with id " + id));
    }
    public void deleteInterview(Long id) {
        interviewRepository.deleteById(id);
    }
}
