package com.annadhan.repository;

import com.annadhan.entity.DeliveryTask;
import com.annadhan.entity.User;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DeliveryTaskRepository extends JpaRepository<DeliveryTask, Long> {
    List<DeliveryTask> findByVolunteerOrderByAssignedAtDesc(User volunteer);

    List<DeliveryTask> findByNgoOrderByAssignedAtDesc(User ngo);
}

