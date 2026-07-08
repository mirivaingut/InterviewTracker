package com.interviewtracker.controller;

import com.interviewtracker.dto.AuthRequest;
import com.interviewtracker.dto.AuthResponse;
import com.interviewtracker.service.AuthService;
import com.interviewtracker.config.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtUtil jwtUtil;

    public AuthController(AuthService authService, JwtUtil jwtUtil) {
        this.authService = authService;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Validated @RequestBody AuthRequest request) {
        authService.authenticate(request);
        String token = jwtUtil.generateToken(new org.springframework.security.core.userdetails.User(request.getEmail(), "", java.util.Collections.emptyList()));
        return ResponseEntity.ok(new AuthResponse(token));
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Validated @RequestBody AuthRequest request) {
        authService.register(request);
        String token = jwtUtil.generateToken(new org.springframework.security.core.userdetails.User(request.getEmail(), "", java.util.Collections.emptyList()));
        return ResponseEntity.ok(new AuthResponse(token));
    }
}
