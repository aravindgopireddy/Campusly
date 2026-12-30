package com.campusly.backend.controller;

import com.campusly.backend.entity.Follow;
import com.campusly.backend.service.FollowService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/follows")
public class FollowController {

    private final FollowService followService;

    public FollowController(FollowService followService) {
        this.followService = followService;
    }

    // Follow a student.
    @PostMapping("/{followingId}")
    public ResponseEntity<Follow> followStudent(
            @PathVariable Long followingId,
            Authentication authentication) {

        Follow follow = followService.followStudent(
                followingId,
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(follow);
    }

    // Unfollow a student.
    @DeleteMapping("/{followingId}")
    public ResponseEntity<Void> unfollowStudent(
            @PathVariable Long followingId,
            Authentication authentication) {

        followService.unfollowStudent(
                followingId,
                authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }

    // Get students followed by the logged-in student.
    @GetMapping("/following")
    public ResponseEntity<List<Follow>> getFollowing(
            Authentication authentication) {

        return ResponseEntity.ok(
                followService.getFollowing(authentication.getName())
        );
    }

    // Get a student's followers.
    @GetMapping("/{studentId}/followers")
    public ResponseEntity<List<Follow>> getFollowers(
            @PathVariable Long studentId) {

        return ResponseEntity.ok(
                followService.getFollowers(studentId)
        );
    }

    // Get follower count.
    @GetMapping("/{studentId}/followers/count")
    public ResponseEntity<Long> getFollowerCount(
            @PathVariable Long studentId) {

        return ResponseEntity.ok(
                followService.getFollowerCount(studentId)
        );
    }

    // Get following count.
    @GetMapping("/{studentId}/following/count")
    public ResponseEntity<Long> getFollowingCount(
            @PathVariable Long studentId) {

        return ResponseEntity.ok(
                followService.getFollowingCount(studentId)
        );
    }
}