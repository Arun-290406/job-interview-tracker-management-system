package com.examly.springapp.service;

import com.examly.springapp.entity.Application;
import com.examly.springapp.repository.ApplicationRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {
    @Autowired
    ApplicationRepository application_repo;

    public List<Application> fetchapplicationdetails() {
                return application_repo.findAll();

    }

    public Application insertApplicationDetails(Application data) {
                return application_repo.save(data);

        
    }

    public String updateApplicationRecords(Application data, int id) {
         if(application_repo.existsById(id))
        {
            application_repo.save(data);
            return "Data updates successfully";
        }
        else
        {
            return "Data not updated";
        }
        
    }
       

    public String deleteApplicationRecords(int id) {
        
     if(application_repo.existsById(id))
        {
            application_repo.deleteById(id);
            return "Data deleted successfully";
        }
        else
        {
            return id+"Data not found";
        }
       
    }

}
