package com.examly.springapp.service;

import com.examly.springapp.entity.Company;
import com.examly.springapp.repository.CompanyRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CompanyService {
    @Autowired
    CompanyRepository company_repo;

    public List<Company> fetchcompanydetails() {
        return company_repo.findAll();
       
    }

    public Company insertCompanyDetails(Company data) {
        return company_repo.save(data);
        
    }

    public String updateCompanyRecords(Company data, int id) {
         if(company_repo.existsById(id))
        {
            company_repo.save(data);
            return "Data updates successfully";
        }
        else
        {
            return "Data not updated";
        }
        
    }

    public String deleteCompanyRecords(int id) {
        if(company_repo.existsById(id))
        {
            company_repo.deleteById(id);
            return "Data deleted successfully";
        }
        else
        {
            return id+"Data not found";
        }
        
    }


}
