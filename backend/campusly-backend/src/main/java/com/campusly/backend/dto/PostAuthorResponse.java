package com.campusly.backend.dto;

import com.campusly.backend.entity.Student;

// Contains only public student information needed in a post
public class PostAuthorResponse {

    private Long id;
    private String fullName;
    private String profileImageUrl;

    // Convert Student entity into a safe author response
    public PostAuthorResponse(Student student) {
        this.id = student.getId();
        this.fullName = student.getFullName();
        this.profileImageUrl = student.getProfileImageUrl();
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getProfileImageUrl() {
        return profileImageUrl;
    }
}