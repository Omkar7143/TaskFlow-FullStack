package com.taskflow.backend.controller;

import com.taskflow.backend.entity.Project;
import com.taskflow.backend.service.ProjectService;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "*")
public class ProjectController {

    @Autowired
    private ProjectService projectService;

    // CREATE PROJECT

    @PostMapping
    public Project createProject(
            @RequestBody Project project
    ) {

        return projectService.createProject(
                project,
                "Omkar"
        );
    }

    // GET ALL PROJECTS

    @GetMapping
    public List<Project> getAllProjects() {

        return projectService.getAllProjects();
    }
}