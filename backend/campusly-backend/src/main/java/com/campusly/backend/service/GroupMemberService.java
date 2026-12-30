
package com.campusly.backend.service;

import com.campusly.backend.dto.GroupMemberResponse;
import com.campusly.backend.entity.GroupMember;
import com.campusly.backend.entity.Student;
import com.campusly.backend.repository.GroupMemberRepository;
import com.campusly.backend.repository.StudentRepository;
import com.campusly.backend.repository.StudyGroupRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class GroupMemberService {

    private final GroupMemberRepository groupMemberRepository;
    private final StudentRepository studentRepository;
    private final StudyGroupRepository studyGroupRepository;

    // Constructor injection for all required repositories.
    public GroupMemberService(
            GroupMemberRepository groupMemberRepository,
            StudentRepository studentRepository,
            StudyGroupRepository studyGroupRepository) {

        this.groupMemberRepository = groupMemberRepository;
        this.studentRepository = studentRepository;
        this.studyGroupRepository = studyGroupRepository;
    }

    // Join a group using the authenticated student's email.
    public GroupMember joinGroup(Long groupId, String loggedInEmail) {

        // Verify that the requested study group exists.
        studyGroupRepository.findById(groupId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Study group not found!"));

        // Find the authenticated student.
        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Student not found!"));

        Long userId = student.getId();

        // Prevent duplicate memberships.
        if (groupMemberRepository.existsByGroupIdAndUserId(
                groupId, userId)) {

            throw new IllegalArgumentException(
                    "You have already joined this group!");
        }

        // Create and save the membership.
        GroupMember member = new GroupMember();
        member.setGroupId(groupId);
        member.setUserId(userId);

        return groupMemberRepository.save(member);
    }

    // Leave a group using the authenticated student's email.
    @Transactional
    public void leaveGroup(Long groupId, String loggedInEmail) {

        // Find the authenticated student.
        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Student not found!"));

        // Find this student's membership.
        GroupMember member = groupMemberRepository
                .findByGroupIdAndUserId(groupId, student.getId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "You have not joined this group!"));

        groupMemberRepository.delete(member);
    }

    // Get all members with their student profile information.
    public List<GroupMemberResponse> getGroupMembers(Long groupId) {

        return groupMemberRepository.findByGroupId(groupId)
                .stream()
                .map(member -> {

                    Student student = studentRepository
                            .findById(member.getUserId())
                            .orElseThrow(() ->
                                    new IllegalArgumentException(
                                            "Student not found!"
                                    )
                            );

                    return new GroupMemberResponse(member, student);
                })
                .toList();
    }

    // Get total member count.
    public long getMemberCount(Long groupId) {
        return groupMemberRepository.countByGroupId(groupId);
    }

    // Check membership for the authenticated student.
    public boolean hasJoined(Long groupId, String loggedInEmail) {

        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Student not found!"));

        return groupMemberRepository
                .existsByGroupIdAndUserId(groupId, student.getId());
    }
}
