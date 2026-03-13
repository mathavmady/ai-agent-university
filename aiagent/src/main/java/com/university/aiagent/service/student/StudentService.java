package com.university.aiagent.service.student;

import com.university.aiagent.entity.Student;
import com.university.aiagent.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public Student create(Student student){
        return repository.save(student);
    }

    public List<Student> getAll(){
        return repository.findAll();
    }

    public List<Student> getStudentsBelowGpa(double gpa){
        return repository.findByGpaLessThan(gpa);
    }

}