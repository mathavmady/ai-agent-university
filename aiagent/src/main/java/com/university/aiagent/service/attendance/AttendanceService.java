package com.university.aiagent.service.attendance;

import com.university.aiagent.entity.Attendance;
import com.university.aiagent.repository.AttendanceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository repository;

    public AttendanceService(AttendanceRepository repository) {
        this.repository = repository;
    }

    public Attendance save(Attendance attendance){
        return repository.save(attendance);
    }

    public List<Attendance> getAll(){
        return repository.findAll();
    }

}