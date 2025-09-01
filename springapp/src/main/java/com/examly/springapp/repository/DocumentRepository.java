package com.examly.springapp.repository;

import com.examly.springapp.entity.Document;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface DocumentRepository extends JpaRepository<Document, Long> {

    List<Document> findByUserId(int userId);
    List<Document> findByStatus(String status);
    List<Document> findByFileType(String fileType);
}
