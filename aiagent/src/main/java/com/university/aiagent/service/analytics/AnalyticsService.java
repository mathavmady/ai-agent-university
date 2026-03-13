package com.university.aiagent.service.analytics;

import com.university.aiagent.repository.StudentRepository;
import org.springframework.stereotype.Service;

@Service
public class AnalyticsService {

    private final StudentRepository repository;

    public AnalyticsService(StudentRepository repository) {
        this.repository = repository;
    }

    public long totalStudents(){
        return repository.count();
    }

}