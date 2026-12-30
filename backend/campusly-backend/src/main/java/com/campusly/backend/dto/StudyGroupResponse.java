
package com.campusly.backend.dto;

import java.time.LocalDateTime;
import com.campusly.backend.entity.StudyGroup;

public class StudyGroupResponse {

    private Long id;
    private String groupName;
    private String description;
    private Long createdBy;
    private String creatorName;
    private LocalDateTime createdAt;

    // Copy group details and the creator's name into the response.
    public StudyGroupResponse(StudyGroup group, String creatorName) {

        this.id = group.getId();
        this.groupName = group.getGroupName();
        this.description = group.getDescription();
        this.createdBy = group.getCreatedBy();
        this.creatorName = creatorName;
        this.createdAt = group.getCreatedAt();
    }

    public Long getId() {
        return id;
    }

    public String getGroupName() {
        return groupName;
    }

    public String getDescription() {
        return description;
    }

    public Long getCreatedBy() {
        return createdBy;
    }

    public String getCreatorName() {
        return creatorName;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
