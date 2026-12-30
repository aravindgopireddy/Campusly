
package com.campusly.backend.repository;

import com.campusly.backend.entity.Report;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReportRepository extends JpaRepository<Report, Long> {

    boolean existsByReportedByAndPostId(Long reportedBy, Long postId);

    boolean existsByReportedByAndCommentId(Long reportedBy, Long commentId);

    List<Report> findByReportedByOrderByCreatedAtDesc(Long reportedBy);

    List<Report> findByStatusOrderByCreatedAtDesc(String status);
}
