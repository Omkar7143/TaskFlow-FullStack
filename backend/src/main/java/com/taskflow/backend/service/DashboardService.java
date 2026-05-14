package com.taskflow.backend.service;

import com.taskflow.backend.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
public class DashboardService {

    @Autowired
    private TaskRepository taskRepository;

    public Map<String, Object> getStats() {

        Map<String, Object> stats = new HashMap<>();

        long total = taskRepository.count();
        long completed = taskRepository.countByStatus("DONE");
        long pending = taskRepository.countByStatus("TODO") +
                taskRepository.countByStatus("IN_PROGRESS");

        long overdue = taskRepository.countByDeadlineBeforeAndStatusNot(
                new Date(), "DONE"
        );

        stats.put("totalTasks", total);
        stats.put("completedTasks", completed);
        stats.put("pendingTasks", pending);
        stats.put("overdueTasks", overdue);

        return stats;
    }
}