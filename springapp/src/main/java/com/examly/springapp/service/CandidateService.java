// package com.examly.springapp.service;

// import com.examly.springapp.entity.Candidate;
// import com.examly.springapp.repository.CandidateRepository;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class CandidateService {

//     private final CandidateRepository candidateRepository;

//     public CandidateService(CandidateRepository candidateRepository) {
//         this.candidateRepository = candidateRepository;
//     }

//     public List<Candidate> getAllCandidates() {
//         return candidateRepository.findAll();
//     }

//     public Optional<Candidate> getCandidateById(Long id) {
//         return candidateRepository.findById(id);
//     }

//     public Candidate createCandidate(Candidate candidate) {
//         return candidateRepository.save(candidate);
//     }

//     public Candidate updateCandidate(Long id, Candidate updatedCandidate) {
//         return candidateRepository.findById(id).map(candidate -> {
//             candidate.setName(updatedCandidate.getName());
//             candidate.setEmail(updatedCandidate.getEmail());
//             candidate.setName(updatedCandidate.getName());
//             candidate.setSkills(updatedCandidate.getSkills());
//             return candidateRepository.save(candidate);
//         }).orElseThrow(() -> new RuntimeException("Candidate not found with id " + id));
//     }

//     public void deleteCandidate(Long id) {
//         candidateRepository.deleteById(id);
//     }
// }
