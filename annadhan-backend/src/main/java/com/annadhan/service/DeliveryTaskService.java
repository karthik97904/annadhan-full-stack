package com.annadhan.service;

import com.annadhan.entity.DeliveryTask;
import com.annadhan.entity.Donation;
import com.annadhan.entity.User;
import com.annadhan.repository.DeliveryTaskRepository;
import com.annadhan.repository.DonationRepository;
import java.time.LocalDateTime;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class DeliveryTaskService {
    private final DeliveryTaskRepository taskRepository;
    private final DonationRepository donationRepository;

    public List<DeliveryTask> getAllTasks() {
        return taskRepository.findAll();
    }

    @Transactional
    public String markPickedUp(Long taskId, User volunteer) {
        DeliveryTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new IllegalArgumentException("Task not found"));

        if (task.getStatus() != DeliveryTask.Status.ASSIGNED) {
            throw new IllegalArgumentException("Task cannot be picked up now");
        }

        task.setVolunteer(volunteer);
        task.setStatus(DeliveryTask.Status.PICKED_UP);
        task.getDonation().setStatus(Donation.Status.PICKED_UP);
        donationRepository.save(task.getDonation());
        taskRepository.save(task);
        return "Marked as picked up!";
    }

    @Transactional
    public String markDelivered(Long taskId, User volunteer) {
        DeliveryTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new IllegalArgumentException("Task not found"));

        if (task.getStatus() != DeliveryTask.Status.PICKED_UP) {
            throw new IllegalArgumentException("Task must be picked up before delivery");
        }
        if (task.getVolunteer() == null || !task.getVolunteer().getId().equals(volunteer.getId())) {
            throw new IllegalArgumentException("Only the assigned volunteer can deliver this task");
        }

        task.setStatus(DeliveryTask.Status.DELIVERED);
        task.setDeliveredAt(LocalDateTime.now());
        task.getDonation().setStatus(Donation.Status.DELIVERED);
        donationRepository.save(task.getDonation());
        taskRepository.save(task);
        return "Marked as delivered!";
    }
}

