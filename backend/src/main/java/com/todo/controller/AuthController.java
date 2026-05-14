package com.todo.controller;
import com.todo.model.User;
import com.todo.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private AuthService authService;

  
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return authService.register(user);
    }

 
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {

        Optional<User> loggedUser =
                authService.login(user.getEmail(), user.getPassword());

        if (loggedUser.isPresent()) {
            
            return ResponseEntity.ok(loggedUser.get());
        }

        return ResponseEntity
                .status(401)
                .body("Invalid Credentials");
    }
}