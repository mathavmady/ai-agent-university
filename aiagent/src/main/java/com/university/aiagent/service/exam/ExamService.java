package com.university.aiagent.service.exam;

import com.university.aiagent.entity.Exam;
import com.university.aiagent.repository.ExamRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExamService {

    private final ExamRepository repository;

    public ExamService(ExamRepository repository) {
        this.repository = repository;
    }

    public Exam create(Exam exam){
        return repository.save(exam);
    }

    public List<Exam> getAll(){
        return repository.findAll();
    }
}