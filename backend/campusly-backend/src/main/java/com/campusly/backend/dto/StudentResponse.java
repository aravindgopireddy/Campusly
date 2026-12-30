package com.campusly.backend.dto;

import com.campusly.backend.entity.Student;

public class StudentResponse {

    private Long id;
    private String fullName;
    private String email;
    private String bio;
    private String profileImageUrl;
    private String role;

    public StudentResponse(Student student) {
        this.id = student.getId();
        this.fullName = student.getFullName();
        this.email = student.getEmail();
        this.bio = student.getBio();
        this.profileImageUrl = student.getProfileImageUrl();
        this.role = student.getRole();
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getBio() {
        return bio;
    }

    public String getProfileImageUrl() {
        return profileImageUrl;
    }

    public String getRole() {
        return role;
    }
}