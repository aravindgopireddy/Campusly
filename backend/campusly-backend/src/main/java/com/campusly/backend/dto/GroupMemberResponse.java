
package com.campusly.backend.dto;

import com.campusly.backend.entity.GroupMember;
import com.campusly.backend.entity.Student;

import java.time.LocalDateTime;

public class GroupMemberResponse {

    private Long id;
    private Long userId;
    private String fullName;
    private String email;
    private String profileImageUrl;
    private String role;
    private LocalDateTime joinedAt;

    // Combine membership information with the student's profile.
    public GroupMemberResponse(GroupMember member, Student student) {

        this.id = member.getId();
        this.userId = student.getId();
        this.fullName = student.getFullName();
        this.email = student.getEmail();
        this.profileImageUrl = student.getProfileImageUrl();
        this.role = student.getRole();
        this.joinedAt = member.getJoinedAt();
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getProfileImageUrl() {
        return profileImageUrl;
    }

    public String getRole() {
        return role;
    }

    public LocalDateTime getJoinedAt() {
        return joinedAt;
    }
}
