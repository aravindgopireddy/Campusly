
package com.campusly.backend.service;

import com.campusly.backend.dto.CommentRequest;
import com.campusly.backend.entity.Comment;
import com.campusly.backend.entity.Post;
import com.campusly.backend.entity.Student;
import com.campusly.backend.exception.StudentNotFoundException;
import com.campusly.backend.repository.CommentRepository;
import com.campusly.backend.repository.PostRepository;
import com.campusly.backend.repository.StudentRepository;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CommentService {

    private final CommentRepository commentRepository;
    private final PostRepository postRepository;
    private final StudentRepository studentRepository;
    private final NotificationService notificationService;

    public CommentService(
            CommentRepository commentRepository,
            PostRepository postRepository,
            StudentRepository studentRepository,
            NotificationService notificationService) {

        this.commentRepository = commentRepository;
        this.postRepository = postRepository;
        this.studentRepository = studentRepository;
        this.notificationService = notificationService;
    }

    // Create a comment and notify the post owner.
    @Transactional
    public Comment createComment(
            Long postId,
            CommentRequest request,
            String loggedInEmail) {

        Student commenter = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new StudentNotFoundException("Student not found!"));

        Post post = postRepository.findById(postId)
                .orElseThrow(() ->
                        new StudentNotFoundException("Post not found!"));

        Comment comment = new Comment();
        comment.setPostId(postId);
        comment.setUserId(commenter.getId());
        comment.setContent(request.getContent());

        Comment savedComment = commentRepository.save(comment);

        // Do not notify students about comments on their own posts.
        if (!commenter.getId().equals(post.getUserId())) {

            notificationService.createNotification(
                    post.getUserId(),
                    commenter.getFullName() + " commented on your post",
                    "COMMENT"
            );
        }

        return savedComment;
    }

    // Retrieve comments for a post.
    public List<Comment> getCommentsByPostId(Long postId) {

        if (!postRepository.existsById(postId)) {
            throw new StudentNotFoundException("Post not found!");
        }

        return commentRepository.findByPostId(postId);
    }

    // Delete a comment belonging to the authenticated student.
    @Transactional
    public void deleteComment(Long commentId, String loggedInEmail) {

        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new StudentNotFoundException("Student not found!"));

        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() ->
                        new StudentNotFoundException("Comment not found!"));

        if (!comment.getUserId().equals(student.getId())) {
            throw new IllegalArgumentException(
                    "You can only delete your own comments!"
            );
        }

        commentRepository.delete(comment);
    }
}
