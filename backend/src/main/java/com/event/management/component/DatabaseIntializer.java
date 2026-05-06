package com.event.management.component;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import com.event.management.event_management_system.User;
import com.event.management.repository.UserRepository;

@Component
public class DatabaseIntializer implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Override
    public void run(String... args) throws Exception {
    
        User existingAdmin = userRepository.findByEmail("admin@event.com");    
        
        if(existingAdmin == null) {
            
            User admin = new User();
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setEmail("admin@event.com");
            
            String encryptedPassword = passwordEncoder.encode("admin123");
            
            admin.setPassword(encryptedPassword);
            admin.setRole("ADMIN");
            
            userRepository.save(admin);
            
            System.out.println("Default admin user created successfully!");
            System.out.println("Email: admin@event.com");
            System.out.println("Password: admin123");
            
        } else {
            System.out.println("Admin user already exists in database.");
        }
    }
}