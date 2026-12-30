
package com.campusly.backend.service;

import com.campusly.backend.entity.Comment;
import com.campusly.backend.entity.Post;
import com.campusly.backend.entity.Report;
import com.campusly.backend.entity.Student;

import com.campusly.backend.repository.CommentRepository;
import com.campusly.backend.repository.PostRepository;
import com.campusly.backend.repository.ReportRepository;
import com.campusly.backend.repository.StudentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ReportService {

    private final ReportRepository reportRepository;
    private final StudentRepository studentRepository;
    private final PostRepository postRepository;
    private final CommentRepository commentRepository;

    public ReportService(
            ReportRepository reportRepository,
            StudentRepository studentRepository,
            PostRepository postRepository,
            CommentRepository commentRepository) {

        this.reportRepository = reportRepository;
        this.studentRepository = studentRepository;
        this.postRepository = postRepository;
        this.commentRepository = commentRepository;
    }

    // Report a post.
    @Transactional
    public Report reportPost(Long postId, String reason, String loggedInEmail) {

        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student not found!"));

        Post post = postRepository.findById(postId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Post not found!"));

        if (post.getUserId().equals(student.getId())) {
            throw new IllegalArgumentException(
                    "You cannot report your own post!");
        }

        if (reason == null || reason.isBlank() || reason.length() > 500) {
            throw new IllegalArgumentException(
                    "Reason must contain between 1 and 500 characters!");
        }

        if (reportRepository.existsByReportedByAndPostId(
                student.getId(), postId)) {
            throw new IllegalArgumentException(
                    "You have already reported this post!");
        }

        Report report = new Report();
        report.setReportedBy(student.getId());
        report.setPostId(postId);
        report.setReason(reason.trim());

        return reportRepository.save(report);
    }

    // Report a comment.
    @Transactional
    public Report reportComment(
            Long commentId,
            String reason,
            String loggedInEmail) {

        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student not found!"));

        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Comment not found!"));

        if (comment.getUserId().equals(student.getId())) {
            throw new IllegalArgumentException(
                    "You cannot report your own comment!");
        }

        if (reason == null || reason.isBlank() || reason.length() > 500) {
            throw new IllegalArgumentException(
                    "Reason must contain between 1 and 500 characters!");
        }

        if (reportRepository.existsByReportedByAndCommentId(
                student.getId(), commentId)) {
            throw new IllegalArgumentException(
                    "You have already reported this comment!");
        }

        Report report = new Report();
        report.setReportedBy(student.getId());
        report.setCommentId(commentId);
        report.setReason(reason.trim());

        return reportRepository.save(report);
    }

    // Get reports submitted by the authenticated student.
    public List<Report> getMyReports(String loggedInEmail) {

        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student not found!"));

        return reportRepository.findByReportedByOrderByCreatedAtDesc(
                student.getId());
    }
}
