package com.university.aiagent.service.llm;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

public class LlmResponseParser {

    public static String extractAction(String response){

        try{
            ObjectMapper mapper = new ObjectMapper();
            JsonNode node = mapper.readTree(response);

            if(node.has("action")){
                return node.get("action").asText();
            }

        }catch(Exception ignored){}

        return "unknown";
    }
}