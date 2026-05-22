package com.annadhan.config;

import com.annadhan.entity.User;
import com.annadhan.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@annadhan.local")) {
            User admin = new User();
            admin.setName("ANNADHAN Admin");
            admin.setEmail("admin@annadhan.local");
            admin.setPassword(passwordEncoder.encode("admin1234"));
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);
        }
    }
}

