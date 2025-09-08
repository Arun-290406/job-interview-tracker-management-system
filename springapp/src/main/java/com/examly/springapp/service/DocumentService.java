// package com.examly.springapp.service;

// import com.examly.springapp.entity.Document;
// import com.examly.springapp.repository.DocumentRepository;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class DocumentService {

//     private final DocumentRepository documentRepository;

//     public DocumentService(DocumentRepository documentRepository) {
//         this.documentRepository = documentRepository;
//     }

//     public List<Document> getAllDocuments() {
//         return documentRepository.findAll();
//     }

//     public Optional<Document> getDocumentById(Long id) {
//         return documentRepository.findById(id);
//     }

//     public Document createDocument(Document document) {
//         return documentRepository.save(document);
//     }

//     public Document updateDocument(Long id, Document updatedDocument) {
//         return documentRepository.findById(id).map(document -> {
//             document.setTitle(updatedDocument.getTitle());
//             document.setTitle(updatedDocument.getTitle());
//             document.setFilePath(updatedDocument.getFilePath());
//             document.setUploadedAt(updatedDocument.getUploadedAt());
//             return documentRepository.save(document);
//         }).orElseThrow(() -> new RuntimeException("Document not found with id " + id));
//     }

//     public void deleteDocument(Long id) {
//         documentRepository.deleteById(id);
//     }
// }
