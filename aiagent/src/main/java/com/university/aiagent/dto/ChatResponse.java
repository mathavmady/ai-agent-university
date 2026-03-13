package com.university.aiagent.dto;

import java.util.List;
import java.util.Map;

public class ChatResponse {

    private String response;
    private List<Map<String, Object>> tableData;
    private String actionExecuted;

    public ChatResponse(String response) {
        this.response = response;
    }

    public ChatResponse(String response, List<Map<String, Object>> tableData) {
        this.response = response;
        this.tableData = tableData;
    }

    public ChatResponse(String response, List<Map<String, Object>> tableData, String actionExecuted) {
        this.response = response;
        this.tableData = tableData;
        this.actionExecuted = actionExecuted;
    }

    public String getResponse() {
        return response;
    }

    public List<Map<String, Object>> getTableData() {
        return tableData;
    }

    public String getActionExecuted() {
        return actionExecuted;
    }
}