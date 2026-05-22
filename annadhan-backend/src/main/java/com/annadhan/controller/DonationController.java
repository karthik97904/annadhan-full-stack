package com.annadhan.controller;

import com.annadhan.dto.DonationDto;
import com.annadhan.entity.Donation;
import com.annadhan.entity.User;
import com.annadhan.service.DonationService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/donations")
@RequiredArgsConstructor
public class DonationController {
    private final DonationService donationService;

    @PostMapping
    public ResponseEntity<Donation> addDonation(@Valid @RequestBody DonationDto dto,
            @AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(donationService.addDonation(dto, currentUser));
    }

    @GetMapping
    public ResponseEntity<List<Donation>> getAvailable() {
        return ResponseEntity.ok(donationService.getAvailableDonations());
    }

    @GetMapping("/my")
    public ResponseEntity<List<Donation>> getMyDonations(@AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(donationService.getMyDonations(currentUser));
    }
}

