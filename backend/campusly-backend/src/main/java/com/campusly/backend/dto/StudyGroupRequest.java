package com.campusly.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class StudyGroupRequest {

    // Every group needs a name, up to 100 characters.
    @NotBlank(message = "Group name is required!")
    @Size(max = 100, message = "Group name cannot exceed 100 characters!")
    private String groupName;

    // Description is optional.
    @Size(max = 500, message = "Description cannot exceed 500 characters!")
    private String description;

    public StudyGroupRequest() {
    }

    public String getGroupName() {
        return groupName;
    }

    public void setGroupName(String groupName) {
        this.groupName = groupName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}