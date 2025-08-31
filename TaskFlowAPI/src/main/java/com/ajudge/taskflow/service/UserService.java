package com.ajudge.taskflow.service;

import com.ajudge.taskflow.dto.RegistrationRequest;
import com.ajudge.taskflow.model.User;
import com.ajudge.taskflow.repository.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional // azért, hogy az egész method egy transaction legyen, ami így egyben visszavonható
    public User registerUser(RegistrationRequest userRegistrationRequest) {
        if (userRepository.existsByUsername(userRegistrationRequest.getUsername())) {
            throw new RuntimeException("Username already taken.");
        }

        if (userRepository.existsByEmail(userRegistrationRequest.getEmail())) {
            throw new RuntimeException("Email already in use.");
        }

        User user = new User();
        user.setUsername(userRegistrationRequest.getUsername());
        user.setEmail(userRegistrationRequest.getEmail());

        String encodedPassword = passwordEncoder.encode(userRegistrationRequest.getPassword());
        user.setPassword(encodedPassword);

        return userRepository.save(user);
    }
}