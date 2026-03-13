package com.university.aiagent.controller;

import com.university.aiagent.dto.DashboardStats;
import com.university.aiagent.service.DashboardService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService service;

    public DashboardController(DashboardService service) {
        this.service = service;
    }

    @GetMapping
    public DashboardStats getStats(){
        return service.getStats();
    }

}