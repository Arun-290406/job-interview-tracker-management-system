package com.examly.springapp.service;

import com.examly.springapp.entity.User;
import com.examly.springapp.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

   @Autowired
   UserRepository user_repo;
    

    public List<User> fetchuserdetails() {
        return user_repo.findAll();
    }
    public User insertUserDetails(User data) {
        return user_repo.save(data);
    }
    public String updateUserRecords(User data, int id) {
        if(user_repo.existsById(id))
        {
            user_repo.save(data);
            return "Data updates successfully";
        }
        else
        {
            return "Data not updated";
        }
    }
    public String deleteUserRecords(int id) {
        if(user_repo.existsById(id))
        {
            user_repo.deleteById(id);
            return "Data deleted successfully";
        }
        else
        {
            return id+"Data not found";
        }
    }
}
