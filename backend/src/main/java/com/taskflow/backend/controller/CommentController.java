package com.taskflow.backend.controller;

import com.taskflow.backend.entity.Comment;
import com.taskflow.backend.service.CommentService;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/comments")
@CrossOrigin("*")
public class CommentController {

    @Autowired
    private CommentService commentService;

    // ADD COMMENT

    @PostMapping("/task/{taskId}")
    public Comment addComment(

            @PathVariable Long taskId,

            @RequestBody Map<String, String> body
    ) {

        Long userId =
                Long.parseLong(body.get("userId"));

        String message =
                body.get("message");

        return commentService.addComment(
                taskId,
                userId,
                message
        );
    }

    // GET COMMENTS

    @GetMapping("/task/{taskId}")
    public List<Comment> getComments(
            @PathVariable Long taskId
    ) {

        return commentService.getCommentsByTask(
                taskId
        );
    }
}