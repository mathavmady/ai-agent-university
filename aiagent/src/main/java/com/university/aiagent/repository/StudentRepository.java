package com.university.aiagent.repository;

import com.university.aiagent.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    @Query("SELECT COUNT(DISTINCT s.department) FROM Student s")
    Long countDepartments();

    List<Student> findByGpaLessThan(double gpa);

}