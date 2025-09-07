package com.examly.springapp.entity;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity
@Table(name = "interviews")
public class Interview {

    @Id
    private Long id;
    private int applicationId;
    private String interviewType;
    private int interviewRound;
    private String scheduledDate;
    private int durationMinutes;
    private String interviewerName;
    private String interviewerEmail;
    private String interviewerRole;
    private String meetingLink;
    private String location;
    private String preparationStatus;
    private String interviewStatus;
    private String feedback;
    private String technicalTopics;   
    private String questionsAsked;    
    private double performanceRating;
    private String nextSteps;
    private String followUpDate;
    private String createdDate;
    private String updatedDate;
    public void setId(int intExact) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setId'");
    }
    public Object getFeedback() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getFeedback'");
    }
    public Object getScheduledAt() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getScheduledAt'");
    }
    public Object getStatus() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getStatus'");
    }
    public Object getInterviewerName() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getInterviewerName'");
    }
    public Object getCandidateName() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getCandidateName'");
    }
    public void setCandidateName(Object candidateName) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setCandidateName'");
    }
    public void setInterviewType(Object interviewerName2) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setInterviewType'");
    }
    public void setScheduledAt(Object scheduledAt) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setScheduledAt'");
    }
    public void setFeedback(Object feedback2) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setFeedback'");
    }
    public void setStatus(Object status) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setStatus'");
    }
}
