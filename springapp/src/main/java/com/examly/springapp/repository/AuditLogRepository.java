package com.examly.springapp.repository;

import com.examly.springapp.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
    List<AuditLog> findByUserId(int userId);
    List<AuditLog> findByEntityName(String entityName);
    List<AuditLog> findByAction(String action);
}
