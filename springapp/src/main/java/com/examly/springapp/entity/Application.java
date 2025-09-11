package com.examly.springapp.entity;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.Data;

@Entity
@Table(name = "applications")
@Data
public class Application {

    @Id
    private int id;
    private int candidateId;
    private int companyId;
    private String positionTitle;
    private String jobDescription;
    private String applicationDate;
    private String applicationDeadline;
    private String status;
    private String applicationSource;
    private double salaryOffered;
    private double salaryNegotiated;
    private String priorityLevel;
    private String notes;
    private String rejectionReason;
    private String nextAction;
    private String nextActionDate;
    private boolean isArchived;
    private String createdDate;
    private String updatedDate;
    
}
