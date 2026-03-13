package com.university.aiagent.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardStats {
    private Long totalStudents;
    private Long totalExams;
    private Double avgAttendance;
    private Long departments;
}
