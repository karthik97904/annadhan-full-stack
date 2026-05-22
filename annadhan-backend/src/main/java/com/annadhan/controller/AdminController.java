package com.annadhan.controller;

import com.annadhan.entity.Donation;
import com.annadhan.entity.User;
import com.annadhan.repository.DonationRepository;
import com.annadhan.repository.UserRepository;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {
    private final UserRepository userRepository;
    private final DonationRepository donationRepository;

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @GetMapping("/donations")
    public ResponseEntity<List<Donation>> getAllDonations() {
        return ResponseEntity.ok(donationRepository.findAll());
    }

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Long>> getDashboard() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("totalUsers", userRepository.count());
        stats.put("totalDonations", donationRepository.count());
        stats.put("available", (long) donationRepository.findByStatusOrderByCreatedAtDesc(Donation.Status.AVAILABLE).size());
        stats.put("delivered", (long) donationRepository.findByStatusOrderByCreatedAtDesc(Donation.Status.DELIVERED).size());
        return ResponseEntity.ok(stats);
    }
}

