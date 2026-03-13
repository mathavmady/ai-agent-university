package com.university.aiagent.service.llm;

public class PromptBuilder {

    public static String buildAgentPrompt(String purpose){

        return "Create an AI agent for: " + purpose;
    }

}