// package com.examly.springapp.service;

// import com.examly.springapp.entity.Company;
// import com.examly.springapp.repository.CompanyRepository;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class CompanyService {

//     private final CompanyRepository companyRepository;

//     public CompanyService(CompanyRepository companyRepository) {
//         this.companyRepository = companyRepository;
//     }

//     public List<Company> getAllCompanies() {
//         return companyRepository.findAll();
//     }

//     public Optional<Company> getCompanyById(Long id) {
//         return companyRepository.findById(id);
//     }

//     public Company createCompany(Company company) {
//         return companyRepository.save(company);
//     }

//     public Company updateCompany(Long id, Company updatedCompany) {
//         return companyRepository.findById(id).map(company -> {
//             company.setName(updatedCompany.getName());
//             company.setLocation(updatedCompany.getLocation());
//             company.setIndustry(updatedCompany.getIndustry());
//             return companyRepository.save(company);
//         }).orElseThrow(() -> new RuntimeException("Company not found with id " + id));
//     }

//     public void deleteCompany(Long id) {
//         companyRepository.deleteById(id);
//     }
// }
