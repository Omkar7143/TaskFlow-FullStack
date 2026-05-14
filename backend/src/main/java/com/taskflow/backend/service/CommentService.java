package com.taskflow.backend.service;

import com.taskflow.backend.entity.Comment;
import com.taskflow.backend.entity.Task;
import com.taskflow.backend.entity.User;

import com.taskflow.backend.repository.CommentRepository;
import com.taskflow.backend.repository.TaskRepository;
import com.taskflow.backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private UserRepository userRepository;

    // ADD COMMENT

    public Comment addComment(
            Long taskId,
            Long userId,
            String message
    ) {

        Task task = taskRepository
                .findById(taskId)
                .orElseThrow();

        User user = userRepository
                .findById(userId)
                .orElseThrow();

        Comment comment = new Comment();

        comment.setTask(task);

        comment.setUser(user);

        comment.setMessage(message);

        return commentRepository.save(comment);
    }

    // GET TASK COMMENTS

    public List<Comment> getCommentsByTask(
            Long taskId
    ) {

        Task task = taskRepository
                .findById(taskId)
                .orElseThrow();

        return commentRepository.findByTask(task);
    }
}