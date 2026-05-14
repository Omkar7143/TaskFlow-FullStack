package com.taskflow.backend.controller;

import com.taskflow.backend.dto.TaskRequest;
import com.taskflow.backend.entity.Task;
import com.taskflow.backend.service.TaskService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/member/tasks")
@CrossOrigin(origins = "*")
public class TaskController {

    @Autowired
    private TaskService taskService;

    // CREATE TASK

    @PostMapping
    public Task createTask(
            @RequestBody TaskRequest request
    ) {

        return taskService.createTask(request);
    }

    // GET ALL TASKS

    @GetMapping
    public List<Task> getAllTasks() {

        return taskService.getAllTasks();
    }

    // GET SINGLE TASK

    @GetMapping("/{id}")
    public Task getTaskById(
            @PathVariable Long id
    ) {

        return taskService.getTaskById(id);
    }

    // UPDATE FULL TASK

    @PutMapping("/{id}")
    public Task updateTask(

            @PathVariable Long id,

            @RequestBody TaskRequest request
    ) {

        return taskService.updateTask(
                id,
                request
        );
    }

    // DELETE TASK

    @DeleteMapping("/{id}")
    public String deleteTask(
            @PathVariable Long id
    ) {

        taskService.deleteTask(id);

        return "Task deleted successfully";
    }
}