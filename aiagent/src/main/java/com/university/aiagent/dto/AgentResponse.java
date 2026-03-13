package com.university.aiagent.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AgentResponse {

    private Long id;
    private String name;
    private String domain;
    private String description;

}