package com.taskflow.backend.dto;

import lombok.Data;

@Data
public class TaskRequest {

    private String title;

    private String description;

    private String status;

    private String priority;

    private String dueDate;

    private Long projectId;

    private Long assignedUserId;
}