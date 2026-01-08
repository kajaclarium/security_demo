package com.clarium.SecurityDemo.service;

import com.clarium.SecurityDemo.model.Role;
import com.clarium.SecurityDemo.model.Users;
import com.clarium.SecurityDemo.repository.UserRepo;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

@Component
public class AdminUserInitializer {

    @Bean
    public CommandLineRunner createAdminUser(UserRepo userRepo, PasswordEncoder passwordEncoder){
        return args -> {
           if(userRepo.findByUsername("admin").isEmpty()){
               Users admin = new Users();
               admin.setUsername("admin");
               admin.setPassword(passwordEncoder.encode("admin1234"));
               admin.setRole(Role.ADMIN);
               userRepo.save(admin);
               System.out.println("Default ADMIN account is Created...");
           }
            if(userRepo.findByUsername("user").isEmpty()){
                Users admin = new Users();
                admin.setUsername("user");
                admin.setPassword(passwordEncoder.encode("user1234"));
                admin.setRole(Role.USER);
                userRepo.save(admin);
                System.out.println("Default USER account is Created...");
            }
        };
    }

}
