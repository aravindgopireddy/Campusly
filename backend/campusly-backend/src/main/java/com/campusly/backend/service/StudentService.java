
package com.campusly.backend.service;

import com.campusly.backend.entity.Student;

import com.campusly.backend.exception.EmailAlreadyExistsException;
import com.campusly.backend.exception.StudentNotFoundException;
import com.campusly.backend.exception.InvalidCredentialsException;

import com.campusly.backend.repository.StudentRepository;

import com.campusly.backend.dto.StudentResponse;
import com.campusly.backend.dto.StudentRequest;
import com.campusly.backend.dto.StudentUpdateRequest;
import com.campusly.backend.dto.LoginRequest;
import com.campusly.backend.dto.LoginResponse;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    // Constructor injection
    public StudentService(
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // Welcome message
    public String getWelcomeMessage() {
        return "Welcome to Campusly!";
    }

    // Get all students
    public List<StudentResponse> getAllStudents() {

        List<Student> students = studentRepository.findAll();

        return students.stream()
                .map(StudentResponse::new)
                .toList();
    }

    // Get student by ID
    public StudentResponse getStudentById(Long id) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new StudentNotFoundException("Student not found!"));

        return new StudentResponse(student);
    }

    // Register a new student
    public StudentResponse createStudent(StudentRequest request) {

        if (studentRepository.existsByEmail(request.getEmail())) {

            throw new EmailAlreadyExistsException(
                    "Email is already registered!"
            );
        }

        Student student = new Student();

        student.setFullName(request.getFullName());
        student.setEmail(request.getEmail());

        student.setPasswordHash(
                passwordEncoder.encode(request.getPassword())
        );

        student.setBio(request.getBio());
        student.setRole("STUDENT");

        Student savedStudent = studentRepository.save(student);

        return new StudentResponse(savedStudent);
    }

    // Update student profile
    public StudentResponse updateStudent(
            Long id,
            StudentUpdateRequest request) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new StudentNotFoundException("Student not found!"));

        student.setFullName(request.getFullName());
        student.setBio(request.getBio());
        student.setProfileImageUrl(request.getProfileImageUrl());

        Student updatedStudent = studentRepository.save(student);

        return new StudentResponse(updatedStudent);
    }

    // Delete student
    public void deleteStudent(Long id) {

        studentRepository.findById(id)
                .orElseThrow(() ->
                        new StudentNotFoundException("Student not found!"));

        studentRepository.deleteById(id);
    }

    // Search students by name
    public List<StudentResponse> searchStudents(String name) {

        List<Student> students =
                studentRepository.findByFullNameContainingIgnoreCase(name);

        return students.stream()
                .map(StudentResponse::new)
                .toList();
    }

    // Login student and generate JWT
    public LoginResponse loginStudent(LoginRequest request) {

        Student student = studentRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new InvalidCredentialsException(
                                "Invalid email or password!"
                        ));

        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                student.getPasswordHash()
        );

        if (!passwordMatches) {

            throw new InvalidCredentialsException(
                    "Invalid email or password!"
            );
        }

        // Generate JWT after successful password verification
        String token = jwtService.generateToken(
                student.getId(),
                student.getEmail(),
                student.getRole()
        );

        return new LoginResponse(
                student.getId(),
                student.getFullName(),
                student.getEmail(),
                student.getRole(),
                "Login successful!",
                token
        );
    }
}
