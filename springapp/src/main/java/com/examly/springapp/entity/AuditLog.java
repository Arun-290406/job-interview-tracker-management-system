package com.examly.springapp.entity;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.Data;

@Entity
@Table(name = "audit_logs")
@Data
public class AuditLog {

    @Id
    private int  id;
    private int userId;
    private String action;
    private String entityName;
    private int entityId;
    private String oldValue;
    private String newValue;
    private String ipAddress;
    private String userAgent;
    private String createdDate;
}
