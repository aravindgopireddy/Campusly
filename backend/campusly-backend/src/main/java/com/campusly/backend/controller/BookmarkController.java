
package com.campusly.backend.controller;

import com.campusly.backend.entity.Bookmark;
import com.campusly.backend.service.BookmarkService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookmarks")
public class BookmarkController {

    private final BookmarkService bookmarkService;

    public BookmarkController(BookmarkService bookmarkService) {
        this.bookmarkService = bookmarkService;
    }

    // Bookmark a post.
    @PostMapping("/{postId}")
    public ResponseEntity<Bookmark> bookmarkPost(
            @PathVariable Long postId,
            Authentication authentication) {

        Bookmark bookmark = bookmarkService.bookmarkPost(
                postId,
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(bookmark);
    }

    // Remove a bookmark.
    @DeleteMapping("/{postId}")
    public ResponseEntity<Void> removeBookmark(
            @PathVariable Long postId,
            Authentication authentication) {

        bookmarkService.removeBookmark(
                postId,
                authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }

    // Get all bookmarks of the logged-in student.
    @GetMapping
    public ResponseEntity<List<Bookmark>> getMyBookmarks(
            Authentication authentication) {

        return ResponseEntity.ok(
                bookmarkService.getMyBookmarks(authentication.getName())
        );
    }

    // Get the total number of saved posts.
    @GetMapping("/count")
    public ResponseEntity<Long> getBookmarkCount(
            Authentication authentication) {

        return ResponseEntity.ok(
                bookmarkService.getBookmarkCount(authentication.getName())
        );
    }
}
