package com.campusly.backend.repository;

import com.campusly.backend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.List;

public interface StudentRepository
        extends JpaRepository<Student, Long> {

    boolean existsByEmail(String email);
    Optional<Student> findByEmail(String email);
    List<Student> findByFullNameContainingIgnoreCase(String name);
}