package com.university.aiagent.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Exam {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;

    private String subject;

    private String date;

}