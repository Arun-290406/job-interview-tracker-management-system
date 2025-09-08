// package com.examly.springapp.controller;

// import com.examly.springapp.entity.AuditLog;
// import com.examly.springapp.repository.AuditLogRepository;
// import org.springframework.web.bind.annotation.*;
// import java.util.List;

// @RestController
// public class AuditLogController {

//     private final AuditLogRepository auditLogRepository;

//     public AuditLogController(AuditLogRepository auditLogRepository) {
//         this.auditLogRepository = auditLogRepository;
//     }

//     @GetMapping("/fetchauditlogdata")
//     public List<AuditLog> getAllAuditLogs() {
//         return auditLogRepository.findAll();
//     }

//     @GetMapping("/fetchauditlogdata/{id}")
//     public AuditLog getAuditLogById(@PathVariable Long id) {
//         return auditLogRepository.findById(id).orElseThrow();
//     }

//     @PostMapping("/insertauditlogdata")
//     public AuditLog createAuditLog(@RequestBody AuditLog auditLog) {
//         return auditLogRepository.save(auditLog);
//     }

//     @DeleteMapping("/deleteauditlogdata/{id}")
//     public void deleteAuditLog(@PathVariable Long id) {
//         auditLogRepository.deleteById(id);
//     }
// }
