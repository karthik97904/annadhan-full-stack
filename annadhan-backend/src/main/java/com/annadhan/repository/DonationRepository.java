package com.annadhan.repository;

import com.annadhan.entity.Donation;
import com.annadhan.entity.User;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DonationRepository extends JpaRepository<Donation, Long> {
    List<Donation> findByDonorOrderByCreatedAtDesc(User donor);

    List<Donation> findByStatusOrderByCreatedAtDesc(Donation.Status status);
}

