package com.taskflow.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(length = 2000)
    private String description;

    @Enumerated(EnumType.STRING)
    private TaskStatus status;

    private String priority;

    @Temporal(TemporalType.DATE)
    private Date deadline;

    // TASK -> USER RELATION

    @ManyToOne
    @JoinColumn(name = "assigned_user_id")
    @JsonIgnoreProperties({
            "password"
    })
    private User assignedUser;

    // TASK -> PROJECT RELATION

    @ManyToOne
    @JoinColumn(name = "project_id")
    private Project project;
}