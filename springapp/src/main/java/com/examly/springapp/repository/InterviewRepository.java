package com.examly.springapp.repository;

import com.examly.springapp.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {

    List<Interview> findByApplicationId(int applicationId);
    List<Interview> findByInterviewType(String interviewType);
    List<Interview> findByInterviewStatus(String status);
}
