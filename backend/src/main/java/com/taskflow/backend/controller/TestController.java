package com.taskflow.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/api/test")
    public String test() {
        return "Protected API working";
    }

    @GetMapping("/api/admin/test")
    public String adminTest() {
        return "Admin access granted";
    }

    @GetMapping("/api/member/test")
    public String memberTest() {
        return "Member access granted";
    }
}