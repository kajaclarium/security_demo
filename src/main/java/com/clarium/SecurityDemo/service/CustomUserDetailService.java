package com.clarium.SecurityDemo.service;


import com.clarium.SecurityDemo.model.Users;
import com.clarium.SecurityDemo.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.CachePut;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomUserDetailService implements UserDetailsService {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;


    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userRepo.findByUsername(username).orElseThrow(()-> new UsernameNotFoundException("User not Found"));
    }

   @Cacheable(value = "users")
    public List<Users> getUsers(){
        return userRepo.findAll();
    }

    public Users addUsers(Users user){

        String encodedPassword = passwordEncoder.encode(user.getPassword());

        Users newUser = new Users(
                user.getId(), // let DB generate ID
                user.getUsername(),
                encodedPassword,
                user.getRole()
        );
        return userRepo.save(newUser);
    }

    @CachePut(value="users",key="#username")
    public String upateUser(Long id, String username){
         userRepo.findById(id)
                .ifPresent(users -> {
                    users.setUsername(username);
                    userRepo.save(users);
                });
          return username;
    }

    @CacheEvict(value = "users",key="#id")
    public void removeUser(Long id){
        userRepo.deleteById(id);
    }
}
