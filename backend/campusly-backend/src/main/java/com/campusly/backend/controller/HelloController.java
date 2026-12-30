
package com.campusly.backend.controller;

import com.campusly.backend.dto.ApiResponse;
import com.campusly.backend.dto.PostRequest;
import com.campusly.backend.dto.StudentResponse;
import com.campusly.backend.dto.StudentUpdateRequest;
import com.campusly.backend.dto.StudentRequest;
import com.campusly.backend.dto.PostUpdateRequest;
import com.campusly.backend.dto.LikeRequest;
import com.campusly.backend.dto.LoginRequest;
import com.campusly.backend.dto.LoginResponse;
import com.campusly.backend.dto.PostResponse;
import com.campusly.backend.dto.CommentRequest;

import com.campusly.backend.entity.Like;
import com.campusly.backend.entity.Post;
import com.campusly.backend.entity.Comment;

import com.campusly.backend.service.LikeService;
import com.campusly.backend.service.StudentService;
import com.campusly.backend.service.PostService;
import com.campusly.backend.service.CommentService;

import jakarta.validation.Valid;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

@RestController
public class HelloController {

    private final StudentService studentService;
    private final PostService postService;
    private final CommentService commentService;
    private final LikeService likeService;

    // Constructor injection.
    public HelloController(
            StudentService studentService,
            PostService postService,
            CommentService commentService,
            LikeService likeService) {

        this.studentService = studentService;
        this.postService = postService;
        this.commentService = commentService;
        this.likeService = likeService;
    }

    // Welcome API.
    @GetMapping("/api/hello")
    public ResponseEntity<ApiResponse> sayHello() {

        String message = studentService.getWelcomeMessage();

        ApiResponse response = new ApiResponse(
                message,
                "Campusly",
                "Running"
        );

        return ResponseEntity.ok(response);
    }

    // Find student by ID.
    @GetMapping("/api/students/{id}")
    public StudentResponse getStudentById(@PathVariable Long id) {
        return studentService.getStudentById(id);
    }

    // Search students.
    @GetMapping("/api/search")
    public ResponseEntity<List<StudentResponse>> searchStudents(
            @RequestParam String name) {

        return ResponseEntity.ok(
                studentService.searchStudents(name)
        );
    }

    // Create post.
    @PostMapping("/api/posts")
    public ResponseEntity<Post> createPost(
            @Valid @RequestBody PostRequest request) {

        Post response = postService.createPost(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get all students.
    @GetMapping("/api/students")
    public List<StudentResponse> getAllStudents() {
        return studentService.getAllStudents();
    }

    // Register student.
    @PostMapping("/api/students")
    public ResponseEntity<StudentResponse> createStudent(
            @Valid @RequestBody StudentRequest request) {

        StudentResponse response =
                studentService.createStudent(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Update student.
    @PutMapping("/api/students/{id}")
    public ResponseEntity<StudentResponse> updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody StudentUpdateRequest request) {

        StudentResponse response =
                studentService.updateStudent(id, request);

        return ResponseEntity.ok(response);
    }

    // Delete student.
    @DeleteMapping("/api/students/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {

        studentService.deleteStudent(id);

        return ResponseEntity.noContent().build();
    }

    // Get all posts with author information.
    @GetMapping("/api/posts")
    public ResponseEntity<List<PostResponse>> getAllPosts() {

        List<PostResponse> posts = postService.getAllPosts();

        return ResponseEntity.ok(posts);
    }

    // Update post.
    @PutMapping("/api/posts/{id}")
    public ResponseEntity<Post> updatePost(
            @PathVariable Long id,
            @Valid @RequestBody PostUpdateRequest request) {

        Post response = postService.updatePost(id, request);

        return ResponseEntity.ok(response);
    }

    // Delete post.
    @DeleteMapping("/api/posts/{id}")
    public ResponseEntity<Void> deletePost(@PathVariable Long id) {

        postService.deletePost(id);

        return ResponseEntity.noContent().build();
    }

    // Create comment using authenticated student.
    @PostMapping("/api/posts/{postId}/comments")
    public ResponseEntity<Comment> createComment(
            @PathVariable Long postId,
            @Valid @RequestBody CommentRequest request,
            Authentication authentication) {

        Comment response = commentService.createComment(
                postId,
                request,
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get comments for a post.
    @GetMapping("/api/posts/{postId}/comments")
    public ResponseEntity<List<Comment>> getCommentsByPostId(
            @PathVariable Long postId) {

        return ResponseEntity.ok(
                commentService.getCommentsByPostId(postId)
        );
    }

    // Delete comment using authenticated student.
    @DeleteMapping("/api/comments/{id}")
    public ResponseEntity<Void> deleteComment(
            @PathVariable Long id,
            Authentication authentication) {

        commentService.deleteComment(
                id,
                authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }

    // Create like using authenticated student.
    @PostMapping("/api/posts/{postId}/likes")
    public ResponseEntity<Like> createLike(
            @PathVariable Long postId,
            @Valid @RequestBody LikeRequest request,
            Authentication authentication) {

        Like response = likeService.createLike(
                postId,
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get likes for a post.
    @GetMapping("/api/posts/{postId}/likes")
    public ResponseEntity<List<Like>> getLikesByPostId(
            @PathVariable Long postId) {

        return ResponseEntity.ok(
                likeService.getLikesByPostId(postId)
        );
    }

    // Delete like using authenticated student.
    @DeleteMapping("/api/posts/{postId}/likes")
    public ResponseEntity<Void> deleteLike(
            @PathVariable Long postId,
            Authentication authentication) {

        likeService.deleteLike(
                postId,
                authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }

    // Login.
    @PostMapping("/api/login")
    public ResponseEntity<LoginResponse> loginStudent(
            @Valid @RequestBody LoginRequest request) {

        LoginResponse response =
                studentService.loginStudent(request);

        return ResponseEntity.ok(response);
    }
}
