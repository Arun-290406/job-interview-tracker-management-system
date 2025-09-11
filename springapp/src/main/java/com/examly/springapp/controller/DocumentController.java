package com.examly.springapp.controller;

import com.examly.springapp.entity.Document;
import com.examly.springapp.service.DocumentService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
public class DocumentController {
    @Autowired
    DocumentService document_service;

    @GetMapping("/document")
    public List<Document> fetchdocumentdata() {
        return document_service.fetchdocumentdetails();
    }

    @PostMapping("/document")
    public Document insertDocumentData(@RequestBody Document data) {
        return document_service.insertDocumentDetails(data);
    }

    @PutMapping("/document/{id}")
    public String updateDocumentByPreferences(@RequestBody Document data, @PathVariable int id) {
        return document_service.updateDocumentRecords(data,id);
    }

    @DeleteMapping("/document/{id}")
    public String deleteDocumentById(@PathVariable int id) {
        return document_service.deleteDocumentRecords(id);
    }
}