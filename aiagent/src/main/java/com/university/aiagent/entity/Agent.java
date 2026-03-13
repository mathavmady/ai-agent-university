package com.university.aiagent.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Entity
@Data
@NoArgsConstructor
public class Agent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String domain;

    @Column(length = 2000)
    private String description;

    @Column(length = 10000)
    private String systemPrompt;

    @ElementCollection(fetch = FetchType.EAGER)
    private List<String> allowedActions;
}