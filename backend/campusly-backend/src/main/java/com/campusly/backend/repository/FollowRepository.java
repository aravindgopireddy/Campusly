package com.campusly.backend.repository;

import com.campusly.backend.entity.Follow;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FollowRepository extends JpaRepository<Follow, Long> {

    // Check whether a follow relationship already exists.
    boolean existsByFollowerIdAndFollowingId(
            Long followerId,
            Long followingId
    );

    // Find a specific follow relationship.
    Optional<Follow> findByFollowerIdAndFollowingId(
            Long followerId,
            Long followingId
    );

    // Get all students followed by a student.
    List<Follow> findByFollowerId(Long followerId);

    // Get all followers of a student.
    List<Follow> findByFollowingId(Long followingId);

    // Count followers and following.
    long countByFollowingId(Long followingId);

    long countByFollowerId(Long followerId);
}