package com.examly.springapp.controller;

import com.examly.springapp.entity.Company;
import com.examly.springapp.repository.CompanyRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class CompanyController {

    private final CompanyRepository companyRepository;

    public CompanyController(CompanyRepository companyRepository) {
        this.companyRepository = companyRepository;
    }

    @GetMapping
    public List<Company> getAllCompanies() {
        return companyRepository.findAll();
    }

    @GetMapping("/fetchcompanydata")
    public Company getCompanyById(@PathVariable Long id) {
        return companyRepository.findById(id).orElseThrow();
    }

    @PostMapping("/insertcompanydata")
    public Company createCompany(@RequestBody Company company) {
        return companyRepository.save(company);
    }

    @PutMapping("/updatecompanydata/{id}")
    public Company updateCompany(@PathVariable Long id, @RequestBody Company company) {
        company.setId(Math.toIntExact(id));
        return companyRepository.save(company);
    }

    @DeleteMapping("/deletecompanydata/{id}")
    public void deleteCompany(@PathVariable Long id) {
        companyRepository.deleteById(id);
    }
}
