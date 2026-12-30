package com.campusly.backend.dto;

public class ApiResponse {

    private String message;
    private String application;
    private String status;

    public ApiResponse(String message, String application, String status) {
        this.message = message;
        this.application = application;
        this.status = status;
    }

    public String getMessage() {
        return message;
    }

    public String getApplication() {
        return application;
    }

    public String getStatus() {
        return status;
    }
}
