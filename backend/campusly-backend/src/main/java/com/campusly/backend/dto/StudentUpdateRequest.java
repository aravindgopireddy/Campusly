package com.campusly.backend.dto;

public class StudentUpdateRequest {

    private String fullName;
    private String bio;
    private String profileImageUrl;

public String getFullName() {
    return fullName;
}

public void setFullName(String fullName) {
    this.fullName = fullName;
}

public String getBio() {
    return bio;
}

public void setBio(String bio) {
    this.bio = bio;
}

public String getProfileImageUrl() {
    return profileImageUrl;
}

public void setProfileImageUrl(String profileImageUrl) {
    this.profileImageUrl = profileImageUrl;
}
}