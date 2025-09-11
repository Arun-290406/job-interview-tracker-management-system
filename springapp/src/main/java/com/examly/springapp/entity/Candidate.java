package com.examly.springapp.entity;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.Data;

@Entity
@Table(name = "candidates")
@Data
public class Candidate {

    @Id
    private int  id;
    private int userId;
    private String firstName;
    private String lastName;
    private String phone;
    private String currentStatus;
    private String experienceLevel;
    private double targetSalaryMin;
    private double targetSalaryMax;
    private String preferredLocation;
    private String remotePreference;
    private String targetIndustries;   
    private String skills;             
    private int careerCounselorId;
    private String createdDate;
    private String updatedDate;
    
}
