package com.university.aiagent.controller;

import com.university.aiagent.dto.AgentCreateRequest;
import com.university.aiagent.dto.AgentResponse;
import com.university.aiagent.service.AgentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/agents")
@CrossOrigin
public class AgentController {

    private final AgentService agentService;

    public AgentController(AgentService agentService) {
        this.agentService = agentService;
    }

    @PostMapping
    public AgentResponse createAgent(@RequestBody AgentCreateRequest request) {
        return agentService.createAgent(request);
    }

    @GetMapping
    public List<AgentResponse> getAllAgents() {
        return agentService.getAgents();
    }

    @DeleteMapping("/{id}")
    public void deleteAgent(@PathVariable Long id) {
        agentService.deleteAgent(id);
    }
}