
package com.campusly.backend.controller;

import com.campusly.backend.entity.Report;
import com.campusly.backend.service.ReportService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    // Request body for submitting a report.
    public static class ReportRequest {

        @NotBlank(message = "Reason is required")
        @Size(max = 500, message = "Reason cannot exceed 500 characters")
        private String reason;

        public String getReason() {
            return reason;
        }

        public void setReason(String reason) {
            this.reason = reason;
        }
    }

    // Report a post.
    @PostMapping("/posts/{postId}")
    public ResponseEntity<Report> reportPost(
            @PathVariable Long postId,
            @Valid @RequestBody ReportRequest request,
            Authentication authentication) {

        Report report = reportService.reportPost(
                postId,
                request.getReason(),
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(report);
    }

    // Report a comment.
    @PostMapping("/comments/{commentId}")
    public ResponseEntity<Report> reportComment(
            @PathVariable Long commentId,
            @Valid @RequestBody ReportRequest request,
            Authentication authentication) {

        Report report = reportService.reportComment(
                commentId,
                request.getReason(),
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(report);
    }

    // Get reports submitted by the logged-in student.
    @GetMapping("/my-reports")
    public ResponseEntity<List<Report>> getMyReports(
            Authentication authentication) {

        return ResponseEntity.ok(
                reportService.getMyReports(authentication.getName())
        );
    }
}
