package com.campusly.backend.controller;

import com.campusly.backend.dto.GroupMessageRequest;
import com.campusly.backend.dto.GroupMessageResponse;
import com.campusly.backend.service.GroupMessageService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/study-groups/{groupId}/messages")
public class GroupMessageController {

    private final GroupMessageService messageService;

    public GroupMessageController(GroupMessageService messageService) {
        this.messageService = messageService;
    }

    // Send a message
    @PostMapping
    public ResponseEntity<GroupMessageResponse> sendMessage(
            @PathVariable Long groupId,
            @Valid @RequestBody GroupMessageRequest request,
            Authentication authentication) {

        GroupMessageResponse response = messageService.sendMessage(
                groupId,
                request,
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Fetch group messages
    @GetMapping
    public ResponseEntity<List<GroupMessageResponse>> getMessages(
            @PathVariable Long groupId,
            Authentication authentication) {

        List<GroupMessageResponse> messages =
                messageService.getMessages(
                        groupId,
                        authentication.getName()
                );

        return ResponseEntity.ok(messages);
    }
}