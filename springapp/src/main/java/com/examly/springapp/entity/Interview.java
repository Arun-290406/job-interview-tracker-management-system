package com.examly.springapp.entity;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.Data;


@Entity
@Table(name = "interviews")
@Data
public class Interview {

    @Id
    private int id;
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
}
