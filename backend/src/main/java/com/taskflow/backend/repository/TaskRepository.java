package com.taskflow.backend.repository;

import com.taskflow.backend.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Date;

public interface TaskRepository extends JpaRepository<Task, Long> {

    long countByStatus(String status);

    long countByDeadlineBeforeAndStatusNot(Date date, String status);
}