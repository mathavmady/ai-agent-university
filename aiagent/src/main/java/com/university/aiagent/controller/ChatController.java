package com.university.aiagent.controller;

import com.university.aiagent.dto.ChatRequest;
import com.university.aiagent.dto.ChatResponse;
import com.university.aiagent.service.ChatService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public ChatResponse chat(@RequestBody ChatRequest request){
        return chatService.processChat(request);
    }

}