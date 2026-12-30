
package com.campusly.backend.service;

import com.campusly.backend.entity.Follow;
import com.campusly.backend.entity.Student;
import com.campusly.backend.repository.FollowRepository;
import com.campusly.backend.repository.StudentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class FollowService {

    private final FollowRepository followRepository;
    private final StudentRepository studentRepository;
    private final NotificationService notificationService;

    public FollowService(
            FollowRepository followRepository,
            StudentRepository studentRepository,
            NotificationService notificationService) {

        this.followRepository = followRepository;
        this.studentRepository = studentRepository;
        this.notificationService = notificationService;
    }

    // Follow another student and notify them.
    @Transactional
    public Follow followStudent(Long followingId, String loggedInEmail) {

        Student follower = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student not found!"));

        Student following = studentRepository.findById(followingId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student to follow not found!"));

        if (follower.getId().equals(following.getId())) {
            throw new IllegalArgumentException(
                    "You cannot follow yourself!");
        }

        if (followRepository.existsByFollowerIdAndFollowingId(
                follower.getId(), following.getId())) {
            throw new IllegalArgumentException(
                    "You are already following this student!");
        }

        Follow follow = new Follow();
        follow.setFollowerId(follower.getId());
        follow.setFollowingId(following.getId());

        Follow savedFollow = followRepository.save(follow);

        notificationService.createNotification(
                following.getId(),
                follower.getFullName() + " started following you",
                "FOLLOW"
        );

        return savedFollow;
    }

    // Unfollow a student.
    @Transactional
    public void unfollowStudent(Long followingId, String loggedInEmail) {

        Student follower = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student not found!"));

        Follow follow = followRepository
                .findByFollowerIdAndFollowingId(
                        follower.getId(), followingId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "You are not following this student!"));

        followRepository.delete(follow);
    }

    // Get students followed by the logged-in student.
    public List<Follow> getFollowing(String loggedInEmail) {

        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student not found!"));

        return followRepository.findByFollowerId(student.getId());
    }

    // Get followers of a student.
    public List<Follow> getFollowers(Long studentId) {

        if (!studentRepository.existsById(studentId)) {
            throw new IllegalArgumentException("Student not found!");
        }

        return followRepository.findByFollowingId(studentId);
    }

    // Get follower and following counts.
    public long getFollowerCount(Long studentId) {

        if (!studentRepository.existsById(studentId)) {
            throw new IllegalArgumentException("Student not found!");
        }

        return followRepository.countByFollowingId(studentId);
    }

    public long getFollowingCount(Long studentId) {

        if (!studentRepository.existsById(studentId)) {
            throw new IllegalArgumentException("Student not found!");
        }

        return followRepository.countByFollowerId(studentId);
    }
}
