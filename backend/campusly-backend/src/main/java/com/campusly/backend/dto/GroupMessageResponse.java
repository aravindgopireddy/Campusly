package com.campusly.backend.dto;

import com.campusly.backend.entity.GroupMessage;
import com.campusly.backend.entity.Student;

import java.time.LocalDateTime;

public class GroupMessageResponse {

    private Long id;
    private Long groupId;
    private Long senderId;
    private String senderName;
    private String message;
    private LocalDateTime sentAt;

    public GroupMessageResponse(GroupMessage groupMessage, Student sender) {
        this.id = groupMessage.getId();
        this.groupId = groupMessage.getGroupId();
        this.senderId = groupMessage.getSenderId();
        this.senderName = sender.getFullName();
        this.message = groupMessage.getMessage();
        this.sentAt = groupMessage.getSentAt();
    }

    public Long getId() {
        return id;
    }

    public Long getGroupId() {
        return groupId;
    }

    public Long getSenderId() {
        return senderId;
    }

    public String getSenderName() {
        return senderName;
    }

    public String getMessage() {
        return message;
    }

    public LocalDateTime getSentAt() {
        return sentAt;
    }
}