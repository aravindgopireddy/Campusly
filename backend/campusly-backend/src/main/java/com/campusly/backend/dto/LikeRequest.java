
package com.campusly.backend.dto;

import jakarta.validation.constraints.NotNull;

public class LikeRequest {

    @NotNull(message = "User ID is required!")
    private Long userId;

    public LikeRequest() {
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
