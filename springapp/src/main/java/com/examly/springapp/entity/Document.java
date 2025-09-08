package com.examly.springapp.entity;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity
@Table(name = "documents")
public class Document {

    @Id
    private int id;
    private int userId;
    private String fileName;
    private String fileType;
    private String filePath;
    private int fileSize;
    private String status;
    private String uploadedDate;
    private String updatedDate;

}
