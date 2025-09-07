package com.examly.springapp.entity;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "applications")
public class Application {

    @Id
    private Long  id;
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
    public void setId(int intExact) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setId'");
    }
    public Object getCandidateName() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getCandidateName'");
    }
    public Object getPosition() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getPosition'");
    }
    public Object getStatus() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getStatus'");
    }
    public Object getAppliedAt() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getAppliedAt'");
    }
    public void setPosition(Object position) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setPosition'");
    }
    public void setAppliedAt(Object appliedAt) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setAppliedAt'");
    }
    public void setStatus(Object status2) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setStatus'");
    }
    public void setCandidateName(Object candidateName) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setCandidateName'");
    }
}
