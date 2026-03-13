package com.university.aiagent.service;

import com.university.aiagent.dto.DashboardStats;
import com.university.aiagent.repository.AttendanceRepository;
import com.university.aiagent.repository.ExamRepository;
import com.university.aiagent.repository.StudentRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final StudentRepository studentRepo;
    private final ExamRepository examRepo;
    private final AttendanceRepository attendanceRepo;

    public DashboardService(StudentRepository studentRepo,
                            ExamRepository examRepo,
                            AttendanceRepository attendanceRepo) {
        this.studentRepo = studentRepo;
        this.examRepo = examRepo;
        this.attendanceRepo = attendanceRepo;
    }

    public DashboardStats getStats(){

        Long students = studentRepo.count();
        Long exams = examRepo.count();
        Long departments = studentRepo.countDepartments();

        Double avgAttendance = attendanceRepo.findAll()
                .stream()
                .mapToDouble(a -> a.getPercentage())
                .average()
                .orElse(0);

        return new DashboardStats(
                students,
                exams,
                avgAttendance,
                departments
        );
    }
}