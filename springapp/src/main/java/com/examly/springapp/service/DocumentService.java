package com.examly.springapp.service;

import com.examly.springapp.entity.Document;
import com.examly.springapp.repository.DocumentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DocumentService {
        @Autowired
        DocumentRepository document_repo;

    public List<Document> fetchdocumentdetails() {
                return document_repo.findAll();
    }

    public Document insertDocumentDetails(Document data) {
                return document_repo.save(data);

    }

    public String updateDocumentRecords(Document data, int id) {
         if(document_repo.existsById(id))
        {
            document_repo.save(data);
            return "Data updates successfully";
        }
        else
        {
            return "Data not updated";
        }
    }

    public String deleteDocumentRecords(int id) {
         if(document_repo.existsById(id))
        {
            document_repo.deleteById(id);
            return "Data deleted successfully";
        }
        else
        {
            return id+"Data not found";
        }
    }

    
}
