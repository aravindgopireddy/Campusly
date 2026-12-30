package com.campusly.backend.service;

import com.campusly.backend.dto.GroupMessageRequest;
import com.campusly.backend.dto.GroupMessageResponse;
import com.campusly.backend.entity.GroupMessage;
import com.campusly.backend.entity.Student;
import com.campusly.backend.repository.GroupMemberRepository;
import com.campusly.backend.repository.GroupMessageRepository;
import com.campusly.backend.repository.StudentRepository;
import com.campusly.backend.repository.StudyGroupRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GroupMessageService {

    private final GroupMessageRepository messageRepository;
    private final StudyGroupRepository studyGroupRepository;
    private final GroupMemberRepository groupMemberRepository;
    private final StudentRepository studentRepository;

    public GroupMessageService(
            GroupMessageRepository messageRepository,
            StudyGroupRepository studyGroupRepository,
            GroupMemberRepository groupMemberRepository,
            StudentRepository studentRepository) {

        this.messageRepository = messageRepository;
        this.studyGroupRepository = studyGroupRepository;
        this.groupMemberRepository = groupMemberRepository;
        this.studentRepository = studentRepository;
    }

    // Send a message to a study group
    public GroupMessageResponse sendMessage(
            Long groupId,
            GroupMessageRequest request,
            String loggedInEmail) {

        if (!studyGroupRepository.existsById(groupId)) {
            throw new IllegalArgumentException("Study group not found!");
        }

        Student sender = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student not found!"));

        if (!groupMemberRepository.existsByGroupIdAndUserId(
                groupId, sender.getId())) {
            throw new IllegalArgumentException(
                    "You must join this group before sending messages!");
        }

        GroupMessage groupMessage = new GroupMessage();
        groupMessage.setGroupId(groupId);
        groupMessage.setSenderId(sender.getId());
        groupMessage.setMessage(request.getMessage().trim());

        GroupMessage savedMessage = messageRepository.save(groupMessage);

        return new GroupMessageResponse(savedMessage, sender);
    }

    // Retrieve all messages belonging to a study group
    public List<GroupMessageResponse> getMessages(
            Long groupId,
            String loggedInEmail) {

        if (!studyGroupRepository.existsById(groupId)) {
            throw new IllegalArgumentException("Study group not found!");
        }

        Student loggedInStudent = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student not found!"));

        if (!groupMemberRepository.existsByGroupIdAndUserId(
                groupId, loggedInStudent.getId())) {
            throw new IllegalArgumentException(
                    "You must join this group to view messages!");
        }

        List<GroupMessage> messages =
                messageRepository.findByGroupIdOrderBySentAtAsc(groupId);

        return messages.stream()
                .map(message -> {
                    Student sender = studentRepository.findById(
                            message.getSenderId())
                            .orElseThrow(() ->
                                    new IllegalArgumentException(
                                            "Message sender not found!"));

                    return new GroupMessageResponse(message, sender);
                })
                .toList();
    }
}