package com.university.aiagent.service.llm;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.university.aiagent.entity.Agent;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class LlmService {

    private final RestTemplate restTemplate;
    private final ObjectMapper mapper = new ObjectMapper();

    @Value("${llm.api.url}")
    private String agentCreationUrl;

    @Value("${llm.reason.url}")
    private String reasoningUrl;

    public LlmService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    /*
     AGENT CREATION
     */

    public Agent generateAgent(String purpose) {

        try {

            Map<String, String> body = new HashMap<>();
            body.put("purpose", purpose);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<Map<String, String>> request =
                    new HttpEntity<>(body, headers);

            ResponseEntity<String> response =
                    restTemplate.postForEntity(agentCreationUrl, request, String.class);

            return parseAgent(response.getBody());

        } catch (Exception e) {

            System.out.println("Agent creation failed: " + e.getMessage());

            Agent fallback = new Agent();
            fallback.setName("General University Agent");
            fallback.setDomain("general");
            fallback.setDescription(purpose);

            return fallback;
        }
    }

    /*
     EXECUTE AGENT (LLM REASONING)
     */

    public String executeAgent(Agent agent, String message) {

        try {

            Map<String, Object> body = new HashMap<>();

            body.put("agentName", agent.getName());
            body.put("domain", agent.getDomain());
            body.put("allowedActions", agent.getAllowedActions());
            body.put("systemPrompt", agent.getSystemPrompt());
            body.put("userQuery", message);

            System.out.println("Sending request to LLM: " + body);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<Map<String, Object>> request =
                    new HttpEntity<>(body, headers);

            ResponseEntity<String> response =
                    restTemplate.postForEntity(reasoningUrl, request, String.class);

            System.out.println("LLM RESPONSE: " + response.getBody());

            return response.getBody();

        } catch (Exception e) {

            System.out.println("LLM reasoning failed: " + e.getMessage());

            return "{\"status\":\"error\",\"message\":\"LLM failed to respond\"}";
        }
    }

    /*
     PARSE AGENT RESPONSE
     */

    private Agent parseAgent(String response) {

        try {

            JsonNode root = mapper.readTree(response);
            JsonNode agentNode = root.get("agent");

            Agent agent = new Agent();

            agent.setName(agentNode.get("agentName").asText());
            agent.setDomain(agentNode.get("domain").asText());
            agent.setDescription(agentNode.get("description").asText());
            agent.setSystemPrompt(agentNode.get("systemPrompt").asText());

            List<String> actions = mapper.convertValue(
                    agentNode.get("allowedActions"),
                    mapper.getTypeFactory().constructCollectionType(List.class, String.class)
            );

            agent.setAllowedActions(actions);

            return agent;

        } catch (Exception e) {

            System.out.println("Agent parsing failed: " + e.getMessage());

            Agent fallback = new Agent();
            fallback.setName("General University Agent");
            fallback.setDomain("general");
            fallback.setDescription("Fallback agent");

            return fallback;
        }
    }

    /*
     GENERATE FINAL RESPONSE
     */
    public String generateResponse(String question, Object result) {

        if(result == null){
            return "I couldn't find any result for your request.";
        }

        if(result instanceof List<?> list){

            if(list.isEmpty()){
                return "No records found.";
            }

            StringBuilder response = new StringBuilder();
            response.append("Students matching your query:\n\n");

            for(Object obj : list){
                response.append("• ")
                        .append(obj.toString())
                        .append("\n");
            }

            return response.toString();
        }

        return result.toString();
    }
}