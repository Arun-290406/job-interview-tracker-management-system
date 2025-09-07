package com.examly.springapp.entity;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity
@Table(name = "companies")
public class Company {

    @Id
    private Long  id;
    private String name;
    private String industry;
    private String sizeCategory;
    private String location;
    private String website;
    private String description;
    private double cultureRating;
    private double workLifeBalanceRating;
    private double careerGrowthRating;
    private boolean isRemoteFriendly;
    private String applicationDifficulty;
    private int averageResponseTimeDays;
    private int hiringProcessLengthDays;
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
    public Object getLocation() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getLocation'");
    }
    public Object getIndustry() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getIndustry'");
    }
    public void setName(Object name2) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setName'");
    }
    public void setLocation(Object location2) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setLocation'");
    }
    public void setIndustry(Object industry2) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'setIndustry'");
    }
}
