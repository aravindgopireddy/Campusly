
package com.campusly.backend.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CommentRequest {

    @NotNull(message = "User ID is required!")
    private Long userId;

    @NotBlank(message = "Comment cannot be empty!")
    @Size(max = 1000, message = "Comment cannot exceed 1000 characters!")
    private String content;

    public CommentRequest() {
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }
}
