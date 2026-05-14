package com.taskflow.backend.service;

import com.taskflow.backend.dto.TaskRequest;

import com.taskflow.backend.entity.Project;
import com.taskflow.backend.entity.Task;
import com.taskflow.backend.entity.User;
import com.taskflow.backend.entity.TaskStatus;

import com.taskflow.backend.repository.ProjectRepository;
import com.taskflow.backend.repository.TaskRepository;
import com.taskflow.backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.text.SimpleDateFormat;
import java.util.List;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProjectRepository projectRepository;

    // CREATE TASK

    public Task createTask(TaskRequest request) {

        User assignedUser = userRepository
                .findById(request.getAssignedUserId())
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        Project project = projectRepository
                .findById(request.getProjectId())
                .orElseThrow(() ->
                        new RuntimeException("Project not found")
                );

        Task task = new Task();

        task.setTitle(request.getTitle());

        task.setDescription(request.getDescription());

        task.setPriority(request.getPriority());

        task.setStatus(
                TaskStatus.valueOf(
                        request.getStatus()
                )
        );

        task.setAssignedUser(assignedUser);

        task.setProject(project);

        try {

            task.setDeadline(
                    new SimpleDateFormat("yyyy-MM-dd")
                            .parse(request.getDueDate())
            );

        } catch (Exception e) {

            e.printStackTrace();
        }

        return taskRepository.save(task);
    }

    // GET ALL TASKS

    public List<Task> getAllTasks() {

        return taskRepository.findAll();
    }

    // GET SINGLE TASK

    public Task getTaskById(Long id) {

        return taskRepository
                .findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Task not found")
                );
    }

    // FULL UPDATE TASK

    public Task updateTask(
            Long id,
            TaskRequest request
    ) {

        Task task = taskRepository
                .findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Task not found")
                );

        User assignedUser = userRepository
                .findById(request.getAssignedUserId())
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        Project project = projectRepository
                .findById(request.getProjectId())
                .orElseThrow(() ->
                        new RuntimeException("Project not found")
                );

        task.setTitle(request.getTitle());

        task.setDescription(request.getDescription());

        task.setPriority(request.getPriority());

        task.setStatus(
                TaskStatus.valueOf(
                        request.getStatus()
                )
        );

        task.setAssignedUser(assignedUser);

        task.setProject(project);

        try {

            task.setDeadline(
                    new SimpleDateFormat("yyyy-MM-dd")
                            .parse(request.getDueDate())
            );

        } catch (Exception e) {

            e.printStackTrace();
        }

        return taskRepository.save(task);
    }

    // DELETE TASK

    public void deleteTask(Long id) {

        taskRepository.deleteById(id);
    }
}