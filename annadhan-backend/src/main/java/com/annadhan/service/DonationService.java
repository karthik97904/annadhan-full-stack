package com.annadhan.service;

import com.annadhan.dto.DonationDto;
import com.annadhan.entity.DeliveryTask;
import com.annadhan.entity.Donation;
import com.annadhan.entity.User;
import com.annadhan.repository.DeliveryTaskRepository;
import com.annadhan.repository.DonationRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class DonationService {
    private final DonationRepository donationRepository;
    private final DeliveryTaskRepository taskRepository;

    @Transactional
    public Donation addDonation(DonationDto dto, User donor) {
        Donation donation = new Donation();
        donation.setFoodName(dto.getFoodName());
        donation.setQuantity(dto.getQuantity());
        donation.setDescription(dto.getDescription());
        donation.setPickupAddress(dto.getPickupAddress());
        donation.setPickupLatitude(dto.getPickupLatitude());
        donation.setPickupLongitude(dto.getPickupLongitude());
        donation.setDonor(donor);
        return donationRepository.save(donation);
    }

    public List<Donation> getAvailableDonations() {
        return donationRepository.findByStatusOrderByCreatedAtDesc(Donation.Status.AVAILABLE);
    }

    public List<Donation> getMyDonations(User donor) {
        return donationRepository.findByDonorOrderByCreatedAtDesc(donor);
    }

    @Transactional
    public String acceptDonation(Long donationId, User ngo) {
        Donation donation = donationRepository.findById(donationId)
                .orElseThrow(() -> new IllegalArgumentException("Donation not found"));

        if (donation.getStatus() != Donation.Status.AVAILABLE) {
            throw new IllegalArgumentException("Donation is no longer available");
        }

        donation.setStatus(Donation.Status.ACCEPTED);
        donationRepository.save(donation);

        DeliveryTask task = new DeliveryTask();
        task.setDonation(donation);
        task.setNgo(ngo);
        taskRepository.save(task);

        return "Donation accepted!";
    }

    public List<Donation> getAllDonations() {
        return donationRepository.findAll();
    }
}
