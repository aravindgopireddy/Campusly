package com.campusly.backend.repository;

import com.campusly.backend.entity.StudyGroup;
import org.springframework.data.jpa.repository.JpaRepository;

// Provides database operations for StudyGroup using its Long ID.
public interface StudyGroupRepository
        extends JpaRepository<StudyGroup, Long> {
}