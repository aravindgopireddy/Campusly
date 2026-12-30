
package com.campusly.backend.service;

import com.campusly.backend.entity.Like;
import com.campusly.backend.entity.Post;
import com.campusly.backend.entity.Student;
import com.campusly.backend.exception.StudentNotFoundException;
import com.campusly.backend.exception.LikeAlreadyExistsException;
import com.campusly.backend.repository.LikeRepository;
import com.campusly.backend.repository.PostRepository;
import com.campusly.backend.repository.StudentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class LikeService {

    private final LikeRepository likeRepository;
    private final PostRepository postRepository;
    private final StudentRepository studentRepository;
    private final NotificationService notificationService;

    public LikeService(
            LikeRepository likeRepository,
            PostRepository postRepository,
            StudentRepository studentRepository,
            NotificationService notificationService) {

        this.likeRepository = likeRepository;
        this.postRepository = postRepository;
        this.studentRepository = studentRepository;
        this.notificationService = notificationService;
    }

    // Create a like and notify the post owner.
    @Transactional
    public Like createLike(Long postId, String loggedInEmail) {

        Student liker = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new StudentNotFoundException("Student not found!"));

        Post post = postRepository.findById(postId)
                .orElseThrow(() ->
                        new StudentNotFoundException("Post not found!"));

        if (likeRepository.existsByUserIdAndPostId(
                liker.getId(), postId)) {

            throw new LikeAlreadyExistsException(
                    "You have already liked this post!");
        }

        Like like = new Like();
        like.setUserId(liker.getId());
        like.setPostId(postId);

        Like savedLike = likeRepository.save(like);

        // Do not notify when a student likes their own post.
        if (!liker.getId().equals(post.getUserId())) {

            notificationService.createNotification(
                    post.getUserId(),
                    liker.getFullName() + " liked your post",
                    "LIKE"
            );
        }

        return savedLike;
    }

    // Get all likes for a post.
    public List<Like> getLikesByPostId(Long postId) {

        if (!postRepository.existsById(postId)) {
            throw new StudentNotFoundException("Post not found!");
        }

        return likeRepository.findByPostId(postId);
    }

    // Delete a like belonging to the authenticated student.
    @Transactional
    public void deleteLike(Long postId, String loggedInEmail) {

        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new StudentNotFoundException("Student not found!"));

        if (!postRepository.existsById(postId)) {
            throw new StudentNotFoundException("Post not found!");
        }

        if (!likeRepository.existsByUserIdAndPostId(
                student.getId(), postId)) {

            throw new StudentNotFoundException("Like not found!");
        }

        likeRepository.deleteByUserIdAndPostId(
                student.getId(), postId);
    }
}
