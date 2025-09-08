package com.examly.springapp.entity;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "audit_logs")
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
