package com.taskflow.backend.service;

import com.taskflow.backend.dto.LoginRequest;
import com.taskflow.backend.dto.SignupRequest;

import com.taskflow.backend.entity.Role;
import com.taskflow.backend.entity.User;

import com.taskflow.backend.repository.UserRepository;
import com.taskflow.backend.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    // SIGNUP

    public String signup(SignupRequest request) {

        User user = new User();

        user.setName(request.getName());

        user.setEmail(request.getEmail());

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        // STRING -> ENUM CONVERSION

        user.setRole(
                Role.valueOf(
                        request.getRole().toUpperCase()
                )
        );

        userRepository.save(user);

        return "User registered successfully";
    }

    // LOGIN

    public String login(LoginRequest request) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        )) {

            throw new RuntimeException("Invalid password");
        }

        // ENUM -> STRING CONVERSION

        return jwtUtil.generateToken(
                user.getEmail(),
                user.getRole().name()
        );
    }
}