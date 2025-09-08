// package com.examly.springapp.controller;

// import com.examly.springapp.entity.Company;
// import com.examly.springapp.repository.CompanyRepository;
// import org.springframework.web.bind.annotation.*;
// import java.util.List;

// @RestController
// @RequestMapping("/companies")  
// public class CompanyController {

//     private final CompanyRepository companyRepository;

//     public CompanyController(CompanyRepository companyRepository) {
//         this.companyRepository = companyRepository;
//     }

//     @GetMapping
//     public List<Company> getAllCompanies() {
//         return companyRepository.findAll();
//     }

//     @GetMapping("/{id}")
//     public Company getCompanyById(@PathVariable Long id) {
//         return companyRepository.findById(id).orElseThrow();
//     }

//     @PostMapping
//     public Company createCompany(@RequestBody Company company) {
//         return companyRepository.save(company);
//     }

//     @PutMapping("/{id}")
//     public Company updateCompany(@PathVariable Long id, @RequestBody Company company) {
//         company.setId(Math.toIntExact(id));
//         return companyRepository.save(company);
//     }

//     @DeleteMapping("/{id}")
//     public void deleteCompany(@PathVariable Long id) {
//         companyRepository.deleteById(id);
//     }
// }
