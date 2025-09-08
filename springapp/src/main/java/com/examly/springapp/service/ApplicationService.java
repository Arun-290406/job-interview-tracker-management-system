// package com.examly.springapp.service;

// import com.examly.springapp.entity.Application;
// import com.examly.springapp.repository.ApplicationRepository;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class ApplicationService {

//     private final ApplicationRepository applicationRepository;

//     public ApplicationService(ApplicationRepository applicationRepository) {
//         this.applicationRepository = applicationRepository;
//     }

//     public List<Application> getAllApplications() {
//         return applicationRepository.findAll();
//     }

//     public Optional<Application> getApplicationById(Long id) {
//         return applicationRepository.findById(id);
//     }

//     public Application createApplication(Application application) {
//         return applicationRepository.save(application);
//     }

//     public Application updateApplication(Long id, Application updatedApplication) {
//         return applicationRepository.findById(id).map(application -> {
//             application.setCandidateName(updatedApplication.getCandidateName());
//             application.setPosition(updatedApplication.getPosition());
//             application.setStatus(updatedApplication.getStatus());
//             application.setAppliedAt(updatedApplication.getAppliedAt());
//             return applicationRepository.save(application);
//         }).orElseThrow(() -> new RuntimeException("Application not found with id " + id));
//     }

//     public void deleteApplication(Long id) {
//         applicationRepository.deleteById(id);
//     }
// }
