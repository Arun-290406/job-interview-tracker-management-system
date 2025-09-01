package com.examly.springapp.repository;

import com.examly.springapp.entity.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CandidateRepository extends JpaRepository<Candidate, Long> {

    List<Candidate> findByExperienceLevel(String experienceLevel);
    List<Candidate> findByPreferredLocation(String preferredLocation);
    List<Candidate> findByCareerCounselorId(int counselorId);
}
