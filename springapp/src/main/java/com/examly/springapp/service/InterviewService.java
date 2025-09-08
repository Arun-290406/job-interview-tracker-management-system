package com.examly.springapp.service;

import com.examly.springapp.entity.Interview;
import com.examly.springapp.repository.InterviewRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InterviewService {

    @Autowired
    InterviewRepository interview_repo;
    public List<Interview> fetchinterviewdetails() {
        return interview_repo.findAll();

    }
    public Interview insertInterviewDetails(Interview data) {
        return interview_repo.save(data);

    }
    public String updateInterviewRecords(Interview data, int id) {
        if(interview_repo.existsById(id))
        {
            interview_repo.save(data);
            return "Data updates successfully";
        }
        else
        {
            return "Data not updated";
        }
    }
    public String deleteInterviewRecords(int id) {
        if(interview_repo.existsById(id))
        {
            interview_repo.deleteById(id);
            return "Data deleted successfully";
        }
        else
        {
            return id+"Data not found";
        }
    }
}
