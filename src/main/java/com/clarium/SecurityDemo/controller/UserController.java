package com.clarium.SecurityDemo.controller;

import com.clarium.SecurityDemo.dto.UserDto;
import com.clarium.SecurityDemo.model.Users;
import com.clarium.SecurityDemo.service.CacheInspectionService;
import com.clarium.SecurityDemo.service.CustomUserDetailService;
import org.apache.catalina.webresources.Cache;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static org.springframework.http.ResponseEntity.ok;

@RestController
public class UserController {

    @Autowired
    CustomUserDetailService userService;

    @Autowired
    CacheInspectionService cacheInspectionService;

    @GetMapping("/api/home")
    @PreAuthorize("hasAnyRole('ADMIN','USER')")
    public String home() {
        return "index.html";
    }

    @GetMapping("/api/contact")
   @PreAuthorize("hasAuthority('USER_READ')")
    public String contact() {
        return "Contact Page";
    }

    @GetMapping("/api/users")
    @PreAuthorize("hasAuthority('USER_READ')")
    public ResponseEntity<List<Users>> getUsers() {
        return ok(userService.getUsers());
    }

    @PostMapping("/api/adduser")
    @PreAuthorize("hasAuthority('USER_WRITE')")
    public ResponseEntity<Users> addUsers(@RequestBody Users user) {
        return ok(userService.addUsers(user));
    }

    @DeleteMapping("/api/deleteuser/{id}")
    @PreAuthorize("hasAuthority('USER_DELETE')")
    public ResponseEntity<Void> removerUserById(@PathVariable Long id) {
        userService.removeUser(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/api/updateuser/{id}")
    @PreAuthorize("hasAuthority('USER_WRITE')")
    public ResponseEntity<?> updateUser(
            @PathVariable Long id,
            @RequestBody UserDto userDto) {

       String username = userDto.getUsername();
       userService.upateUser(id,username);
        return ResponseEntity.ok("User updated");
    }


    @GetMapping("api/cacheData")
    public void printCache(){
        cacheInspectionService.printCacheContents("users");
    }

}
