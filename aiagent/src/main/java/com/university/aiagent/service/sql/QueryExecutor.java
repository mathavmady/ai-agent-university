package com.university.aiagent.service.sql;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class QueryExecutor {

    private final JdbcTemplate jdbcTemplate;

    public QueryExecutor(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<Map<String,Object>> execute(String sql){

        // security check
        if(!sql.toLowerCase().startsWith("select")){
            throw new RuntimeException("Only SELECT queries allowed");
        }

        return jdbcTemplate.queryForList(sql);
    }
}