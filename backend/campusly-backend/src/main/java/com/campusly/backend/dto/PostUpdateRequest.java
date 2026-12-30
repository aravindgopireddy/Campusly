
package com.campusly.backend.dto;

import jakarta.validation.constraints.NotBlank;

public class PostUpdateRequest {

    @NotBlank(message = "Post content cannot be empty!")
    private String content;

    private String imageUrl;

    public PostUpdateRequest() {
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
}
