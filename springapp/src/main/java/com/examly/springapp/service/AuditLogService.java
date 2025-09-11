package com.examly.springapp.service;

import com.examly.springapp.entity.AuditLog;
import com.examly.springapp.repository.AuditLogRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuditLogService {
    @Autowired
    AuditLogRepository aduitlog_repo;

    public List<AuditLog> fetchAuditLogdetails() {
        return aduitlog_repo.findAll();
        
    }

    public AuditLog insertAuditLogDetails(AuditLog data) {
        return aduitlog_repo.save(data);
       
    }

    public String updateAuditLogRecords(AuditLog data, int id) {
        if(aduitlog_repo.existsById(id))
        {
            aduitlog_repo.save(data);
            return "Data updates successfully";
        }
        else
        {
            return "Data not updated";
        }
       
    }

    public String deleteAuditLogRecords(int id) {
          if(aduitlog_repo.existsById(id))
        {
            aduitlog_repo.deleteById(id);
            return "Data deleted successfully";
        }
        else
        {
            return id+"Data not found";
        }
        
    }

    
}
