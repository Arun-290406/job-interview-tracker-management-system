// package com.examly.springapp.controller;

// import com.examly.springapp.entity.Document;
// import com.examly.springapp.repository.DocumentRepository;
// import org.springframework.web.bind.annotation.*;
// import java.util.List;

// @RestController
// public class DocumentController {

//     private final DocumentRepository documentRepository;

//     public DocumentController(DocumentRepository documentRepository) {
//         this.documentRepository = documentRepository;
//     }

//     @GetMapping("/fetchdocumentdata")
//     public List<Document> getAllDocuments() {
//         return documentRepository.findAll();
//     }

//     @GetMapping("/fetchdocumentdata/{id}")
//     public Document getDocumentById(@PathVariable Long id) {
//         return documentRepository.findById(id).orElseThrow();
//     }

//     @PostMapping("/insertdocumentdata")
//     public Document createDocument(@RequestBody Document document) {
//         return documentRepository.save(document);
//     }

//     @PutMapping("/updatedocumentdata/{id}")
//     public Document updateDocument(@PathVariable Long id, @RequestBody Document document) {
//         document.setId(Math.toIntExact(id));
//         return documentRepository.save(document);
//     }

//     @DeleteMapping("/deletedocumentdata/{id}")
//     public void deleteDocument(@PathVariable Long id) {
//         documentRepository.deleteById(id);
//     }
// }
