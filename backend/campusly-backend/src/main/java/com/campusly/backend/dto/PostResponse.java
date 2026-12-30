package com.campusly.backend.dto;

import com.campusly.backend.entity.Post;
import java.time.LocalDateTime;

// Contains post details and its author's public information
public class PostResponse {

    private Long id;
    private String content;
    private String imageUrl;
    private LocalDateTime createdAt;
    private PostAuthorResponse author;

    // Convert Post entity into a frontend-friendly response
    public PostResponse(Post post, PostAuthorResponse author) {
        this.id = post.getId();
        this.content = post.getContent();
        this.imageUrl = post.getImageUrl();
        this.createdAt = post.getCreatedAt();
        this.author = author;
    }

    public Long getId() {
        return id;
    }

    public String getContent() {
        return content;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public PostAuthorResponse getAuthor() {
        return author;
    }
}