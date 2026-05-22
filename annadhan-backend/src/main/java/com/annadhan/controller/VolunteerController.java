package com.annadhan.controller;

import com.annadhan.dto.MessageResponse;
import com.annadhan.entity.DeliveryTask;
import com.annadhan.entity.User;
import com.annadhan.service.DeliveryTaskService;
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
@RequestMapping("/api/volunteer")
@RequiredArgsConstructor
public class VolunteerController {
    private final DeliveryTaskService taskService;

    @GetMapping("/tasks")
    public ResponseEntity<List<DeliveryTask>> getAllTasks() {
        return ResponseEntity.ok(taskService.getAllTasks());
    }

    @PutMapping("/tasks/pickup/{id}")
    public ResponseEntity<MessageResponse> markPickedUp(@PathVariable Long id,
            @AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(new MessageResponse(taskService.markPickedUp(id, currentUser)));
    }

    @PutMapping("/tasks/deliver/{id}")
    public ResponseEntity<MessageResponse> markDelivered(@PathVariable Long id,
            @AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(new MessageResponse(taskService.markDelivered(id, currentUser)));
    }
}

