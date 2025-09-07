package com.examly.springapp.entity;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "candidates")
public class Candidate {

    @Id
    private Long  id;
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
    public void setId(int intExact) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setId'");
    }
    public Object getName() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getName'");
    }
    public Object getEmail() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getEmail'");
    }
    public Object getSkills() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getSkills'");
    }
    public void setName(Object name) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setName'");
    }
    public void setEmail(Object email) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setEmail'");
    }
    public void setSkills(Object skills2) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setSkills'");
    }
}
