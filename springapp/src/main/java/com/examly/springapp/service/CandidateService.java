package com.examly.springapp.service;

import com.examly.springapp.entity.Candidate;
import com.examly.springapp.repository.CandidateRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CandidateService {
    @Autowired
    CandidateRepository candidate_repo;

    public List<Candidate> fetchcandidatedetails() {
        return candidate_repo.findAll();
        
    }

    public Candidate insertCandidateDetails(Candidate data) {
        return candidate_repo.save(data);
        
    }

    public String updateCandidateRecords(Candidate data, int id) {
         if(candidate_repo.existsById(id))
        {
            candidate_repo.save(data);
            return "Data updates successfully";
        }
        else
        {
            return "Data not updated";
        }
        
    }

    public String deleteCandidateRecords(int id) {
         if(candidate_repo.existsById(id))
        {
            candidate_repo.deleteById(id);
            return "Data deleted successfully";
        }
        else
        {
            return id+"Data not found";
        }
       
    }

    
}
