// package com.examly.springapp.service;

// import com.examly.springapp.entity.User;
// import com.examly.springapp.repository.UserRepository;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class AuthService {

//     private final UserRepository userRepository;

//     public AuthService(UserRepository userRepository) {
//         this.userRepository = userRepository;
//     }

//     public List<User> getAllUsers() {
//         return userRepository.findAll();
//     }

//     public Optional<User> getUserById(Long id) {
//         return userRepository.findById(id);
//     }

//     public User registerUser(User user) {
//         return userRepository.save(user);
//     }

//     public User updateUser(Long id, User updatedUser) {
//         return userRepository.findById(id).map(user -> {
//             user.setUsername(updatedUser.getUsername());
//             user.setEmail(updatedUser.getEmail());
//             user.setPasswordHash(updatedUser.getPasswordHash());
//             user.setRole(updatedUser.getRole());
//             user.setActive(updatedUser.isActive());
//             user.setEmail(updatedUser.isEmailVerified());
//             user.setProfileCompletionPercentage(updatedUser.getProfileCompletionPercentage());
//             return userRepository.save(user);
//         }).orElseThrow(() -> new RuntimeException("User not found with id " + id));
//     }

//     public void deleteUser(Long id) {
//         userRepository.deleteById(id);
//     }

//     public Optional<User> login(String email, String passwordHash) {
//         return userRepository.findByEmailAndPasswordHash(email, passwordHash);
//     }
// }
