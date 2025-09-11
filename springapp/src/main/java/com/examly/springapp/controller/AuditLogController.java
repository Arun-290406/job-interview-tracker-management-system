package com.examly.springapp.controller;

import com.examly.springapp.entity.AuditLog;
import com.examly.springapp.service.AuditLogService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api") 
public class AuditLogController {
    @Autowired
    AuditLogService auditlog_service;

    @GetMapping("/auditlog")
    public List<AuditLog> fetchauditlogdata() {
        return auditlog_service.fetchAuditLogdetails();
    }

    @PostMapping("/auditlog")
    public AuditLog insertAuditLogData(@RequestBody AuditLog data) {
        return auditlog_service.insertAuditLogDetails(data);
    }

    @PutMapping("/auditlog/{id}")
    public String updateAuditLogByPreferences(@RequestBody AuditLog data, @PathVariable int id) {
        return auditlog_service.updateAuditLogRecords(data,id);
    }

    @DeleteMapping("/auditlog/{id}")
    public String deleteAuditLogById(@PathVariable int id) {
        return auditlog_service.deleteAuditLogRecords(id);
    }

    
}
