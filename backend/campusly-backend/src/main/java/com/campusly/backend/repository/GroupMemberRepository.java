package com.campusly.backend.repository;

import com.campusly.backend.entity.GroupMember;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface GroupMemberRepository
        extends JpaRepository<GroupMember, Long> {

    // Find a student's membership in a particular group
    Optional<GroupMember> findByGroupIdAndUserId(
            Long groupId,
            Long userId
    );

    // Find all students belonging to a group
    List<GroupMember> findByGroupId(Long groupId);

    // Find all groups joined by a student
    List<GroupMember> findByUserId(Long userId);

    // Count the members in a group
    long countByGroupId(Long groupId);

    // Check whether a student has joined a group
    boolean existsByGroupIdAndUserId(Long groupId, Long userId);
}