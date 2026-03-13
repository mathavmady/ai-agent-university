package com.university.aiagent.service;

import com.university.aiagent.dto.AgentCreateRequest;
import com.university.aiagent.dto.AgentResponse;
import com.university.aiagent.entity.Agent;
import com.university.aiagent.repository.AgentRepository;
import com.university.aiagent.service.llm.LlmService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AgentService {

    private final AgentRepository repository;
    private final LlmService llmService;

    public AgentService(AgentRepository repository, LlmService llmService) {
        this.repository = repository;
        this.llmService = llmService;
    }

    public AgentResponse createAgent(AgentCreateRequest request) {

        Agent generated = llmService.generateAgent(request.getPurpose());

        Agent saved = repository.save(generated);

        return new AgentResponse(
                saved.getId(),
                saved.getName(),
                saved.getDomain(),
                saved.getDescription()
        );
    }

    public List<AgentResponse> getAgents() {

        return repository.findAll()
                .stream()
                .map(a -> new AgentResponse(
                        a.getId(),
                        a.getName(),
                        a.getDomain(),
                        a.getDescription()))
                .collect(Collectors.toList());
    }

    public void deleteAgent(Long id) {
        repository.deleteById(id);
    }
}