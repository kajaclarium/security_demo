package com.clarium.SecurityDemo.controller;


import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuthController {
    @PostMapping("/login")
    public String login(HttpSession session) {
        session.setAttribute("admin", "admin1234");
        return "Login successful";
    }

    @GetMapping("/profile")
    public String profile(HttpSession session) {
        return "Hello, " + session.getAttribute("user");
    }

    @GetMapping("/checkSession")
    public ResponseEntity<String> checkSession(HttpSession session) {
        return ResponseEntity.ok("Hello, " + session.getAttribute("username"));
    }
}
