package com.university.aiagent.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.university.aiagent.dto.ChatRequest;
import com.university.aiagent.dto.ChatResponse;
import com.university.aiagent.entity.Agent;
import com.university.aiagent.repository.AgentRepository;
import com.university.aiagent.service.llm.LlmService;
import com.university.aiagent.service.sql.QueryExecutor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class ChatService {

    private final AgentRepository agentRepository;
    private final LlmService llmService;
    private final QueryExecutor queryExecutor;
    private final ObjectMapper mapper = new ObjectMapper();

    public ChatService(
            AgentRepository agentRepository,
            LlmService llmService,
            QueryExecutor queryExecutor
    ) {
        this.agentRepository = agentRepository;
        this.llmService = llmService;
        this.queryExecutor = queryExecutor;
    }

    public ChatResponse processChat(ChatRequest request) {

        Agent agent = agentRepository
                .findById(request.getAgentId())
                .orElseThrow(() -> new RuntimeException("Agent not found"));

        String llmResult =
                llmService.executeAgent(agent, request.getMessage());

        try {

            // Debug log (very useful)
            System.out.println("LLM RAW RESPONSE: " + llmResult);

            JsonNode node = mapper.readTree(llmResult);

            // Handle LLM error response
            if(node.has("status") && "error".equals(node.get("status").asText())){
                return new ChatResponse(node.get("message").asText());
            }

            // Extract SQL query
            JsonNode queryNode = node.get("query");

            if(queryNode == null){
                return new ChatResponse("LLM failed to generate SQL query.");
            }

            String query = queryNode.asText();

            // Execute SQL
            List<Map<String,Object>> result =
                    queryExecutor.execute(query);

            return new ChatResponse(formatResult(result));

        } catch (Exception e) {

            return new ChatResponse("Error executing query: " + e.getMessage());
        }
    }

    private String formatResult(List<Map<String,Object>> result){

        if(result.isEmpty()){
            return "No records found.";
        }

        StringBuilder sb = new StringBuilder();

        for(Map<String,Object> row : result){

            sb.append("• ");

            row.forEach((k,v) ->
                    sb.append(k).append(": ").append(v).append("  ")
            );

            sb.append("\n");
        }

        return sb.toString();
    }
}