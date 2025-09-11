package com.examly.springapp.controller;

import com.examly.springapp.entity.Company;
import com.examly.springapp.service.CompanyService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api") 
public class CompanyController {

     @Autowired
    CompanyService company_service;

    @GetMapping("/company")
    public List<Company> fetchcompanydata() {
        return company_service.fetchcompanydetails();
    }

    @PostMapping("/company")
    public Company insertCompanyData(@RequestBody Company data) {
        return company_service.insertCompanyDetails(data);
    }

    @PutMapping("/company/{id}")
    public String updateCompanyByPreferences(@RequestBody Company data, @PathVariable int id) {
        return company_service.updateCompanyRecords(data,id);
    }

    @DeleteMapping("/company/{id}")
    public String deleteCompanyById(@PathVariable int id) {
        return company_service.deleteCompanyRecords(id);
    }
}
