package com.event.management.controller;


import com.event.management.event_management_system.User;
import com.event.management.repository.UserRepository;
// REMOVED: import com.event.management.service.EmailService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")

public class UserController {

	    @Autowired
	    private UserRepository userRepository;
	    
	    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
	    
	    // 1️⃣ USER REGISTRATION - Signup (NO EMAIL)
	    @PostMapping("/register")
	    public User registerUser(@RequestBody User user) {
	        // Check if email already exists
	        User existingUser = userRepository.findByEmail(user.getEmail());
	        if (existingUser != null) {
	            throw new RuntimeException("Email already exists!");
	        }
	        
	        // Encrypt password before saving
	        String encryptedPassword = passwordEncoder.encode(user.getPassword());
	        user.setPassword(encryptedPassword);
	        
	        // Set role as USER (not ADMIN)
	        user.setRole("USER");
	        
	        // Save to database
	        User savedUser = userRepository.save(user);
	        
	        // REMOVED: Welcome email code
	        
	        return savedUser;
	    }
	    
	    // 2️⃣ USER LOGIN - Check credentials
	    @PostMapping("/login")
	    public User loginUser(@RequestBody LoginRequest loginRequest) {
	        // Find user by email
	        User user = userRepository.findByEmail(loginRequest.getEmail());
	        
	        if (user == null) {
	            throw new RuntimeException("User not found!");
	        }
	        
	        // Check password (compare encrypted)
	        boolean passwordMatches = passwordEncoder.matches(
	            loginRequest.getPassword(), 
	            user.getPassword()
	        );
	        
	        if (!passwordMatches) {
	            throw new RuntimeException("Invalid password!");
	        }
	        
	        // Return user (without password for security)
	        user.setPassword(null);
	        return user;
	    }
	    
	    // 3️⃣ GET USER BY EMAIL
	    @GetMapping("/email/{email}")
	    public User getUserByEmail(@PathVariable String email) {
	        User user = userRepository.findByEmail(email);
	        if (user != null) {
	            user.setPassword(null);
	        }
	        return user;
	    }
	}

	// Helper class for login request
	class LoginRequest {
	    private String email;
	    private String password;
	    
	    public String getEmail() { return email; }
	    public void setEmail(String email) { this.email = email; }
	    public String getPassword() { return password; }
	    public void setPassword(String password) { this.password = password; }
	}