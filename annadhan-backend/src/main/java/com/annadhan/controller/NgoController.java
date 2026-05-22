package com.annadhan.controller;

import com.annadhan.dto.MessageResponse;
import com.annadhan.entity.Donation;
import com.annadhan.entity.User;
import com.annadhan.service.DonationService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ngo")
@RequiredArgsConstructor
public class NgoController {
    private final DonationService donationService;

    @GetMapping("/donations")
    public ResponseEntity<List<Donation>> getAvailableDonations() {
        return ResponseEntity.ok(donationService.getAvailableDonations());
    }

    @PutMapping("/accept/{id}")
    public ResponseEntity<MessageResponse> acceptDonation(@PathVariable Long id,
            @AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(new MessageResponse(donationService.acceptDonation(id, currentUser)));
    }
}

