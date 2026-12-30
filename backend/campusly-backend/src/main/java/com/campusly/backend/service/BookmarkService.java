
package com.campusly.backend.service;

import com.campusly.backend.entity.Bookmark;
import com.campusly.backend.entity.Student;
import com.campusly.backend.repository.BookmarkRepository;
import com.campusly.backend.repository.PostRepository;
import com.campusly.backend.repository.StudentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class BookmarkService {

    private final BookmarkRepository bookmarkRepository;
    private final StudentRepository studentRepository;
    private final PostRepository postRepository;

    public BookmarkService(
            BookmarkRepository bookmarkRepository,
            StudentRepository studentRepository,
            PostRepository postRepository) {

        this.bookmarkRepository = bookmarkRepository;
        this.studentRepository = studentRepository;
        this.postRepository = postRepository;
    }

    // Save a post for the logged-in student.
    public Bookmark bookmarkPost(Long postId, String loggedInEmail) {

        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() -> new IllegalArgumentException("Student not found!"));

        if (!postRepository.existsById(postId)) {
            throw new IllegalArgumentException("Post not found!");
        }

        if (bookmarkRepository.existsByUserIdAndPostId(student.getId(), postId)) {
            throw new IllegalArgumentException("Post is already bookmarked!");
        }

        Bookmark bookmark = new Bookmark();
        bookmark.setUserId(student.getId());
        bookmark.setPostId(postId);

        return bookmarkRepository.save(bookmark);
    }

    // Remove a saved post.
    @Transactional
    public void removeBookmark(Long postId, String loggedInEmail) {

        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() -> new IllegalArgumentException("Student not found!"));

        Bookmark bookmark = bookmarkRepository
                .findByUserIdAndPostId(student.getId(), postId)
                .orElseThrow(() -> new IllegalArgumentException("Bookmark not found!"));

        bookmarkRepository.delete(bookmark);
    }

    // Retrieve the logged-in student's saved posts.
    public List<Bookmark> getMyBookmarks(String loggedInEmail) {

        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() -> new IllegalArgumentException("Student not found!"));

        return bookmarkRepository.findByUserIdOrderByCreatedAtDesc(student.getId());
    }

    public long getBookmarkCount(String loggedInEmail) {

        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() -> new IllegalArgumentException("Student not found!"));

        return bookmarkRepository.countByUserId(student.getId());
    }
}
