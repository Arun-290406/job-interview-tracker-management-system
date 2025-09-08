// package com.examly.springapp.controller;

// import com.examly.springapp.entity.Application;
// import com.examly.springapp.repository.ApplicationRepository;
// import org.springframework.web.bind.annotation.*;
// import java.util.List;

// @RestController
// public class ApplicationController {

//     private final ApplicationRepository applicationRepository;

//     public ApplicationController(ApplicationRepository applicationRepository) {
//         this.applicationRepository = applicationRepository;
//     }

//     @GetMapping("/fetchapplicationdata")
//     public List<Application> getAllApplications() {
//         return applicationRepository.findAll();
//     }

//     @GetMapping("/fetchapplicationdata/{id}")
//     public Application getApplicationById(@PathVariable Long id) {
//         return applicationRepository.findById(id).orElseThrow();
//     }

//     @PostMapping("/insertapplicationdata")
//     public Application createApplication(@RequestBody Application application) {
//         return applicationRepository.save(application);
//     }

//     @PutMapping("/updateapplicationdata/{id}")
//     public Application updateApplication(@PathVariable Long id, @RequestBody Application application) {
//         application.setId(Math.toIntExact(id));
//         return applicationRepository.save(application);
//     }

//     @DeleteMapping("/deleteapplicationdata/{id}")
//     public void deleteApplication(@PathVariable Long id) {
//         applicationRepository.deleteById(id);
//     }
// }
