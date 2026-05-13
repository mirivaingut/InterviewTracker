package com.interviewtracker.controller;

import com.interviewtracker.dto.AuthRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<String> login(@Validated @RequestBody AuthRequest request) {
        return ResponseEntity.ok("login-placeholder");
    }

    @PostMapping("/register")
    public ResponseEntity<String> register(@Validated @RequestBody AuthRequest request) {
        return ResponseEntity.ok("register-placeholder");
    }
}
