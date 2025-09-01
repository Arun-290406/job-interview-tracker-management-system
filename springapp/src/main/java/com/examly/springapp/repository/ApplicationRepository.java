package com.examly.springapp.repository;

import com.examly.springapp.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    List<Application> findByCandidateId(int candidateId);
    List<Application> findByCompanyId(int companyId);
    List<Application> findByStatus(String status);
}
