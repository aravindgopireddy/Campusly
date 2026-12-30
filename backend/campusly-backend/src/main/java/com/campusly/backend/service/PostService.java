
package com.campusly.backend.service;

import com.campusly.backend.dto.PostRequest;
import com.campusly.backend.dto.PostUpdateRequest;
import com.campusly.backend.entity.Post;
import com.campusly.backend.entity.Student;
import com.campusly.backend.exception.StudentNotFoundException;
import com.campusly.backend.repository.PostRepository;
import com.campusly.backend.repository.StudentRepository;
import com.campusly.backend.dto.PostResponse;
import com.campusly.backend.dto.PostAuthorResponse;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class PostService {

    private final PostRepository postRepository;
    private final StudentRepository studentRepository;

    public PostService(
            PostRepository postRepository,
            StudentRepository studentRepository) {

        this.postRepository = postRepository;
        this.studentRepository = studentRepository;
    }

    public Post createPost(PostRequest request) {

        if (!studentRepository.existsById(request.getUserId())) {
            throw new StudentNotFoundException("Student not found!");
        }

        Post post = new Post();

        post.setUserId(request.getUserId());
        post.setContent(request.getContent());
        post.setImageUrl(request.getImageUrl());

        Post savedPost = postRepository.save(post);

        return savedPost;
    }

// Retrieve all posts with their author's public information
public List<PostResponse> getAllPosts() {

    List<Post> posts = postRepository.findAll();

    List<PostResponse> postResponses = new java.util.ArrayList<>();

    // Process each post and find its author
    for (Post post : posts) {

        Student student = studentRepository.findById(post.getUserId())
                .orElseThrow(() ->
                        new StudentNotFoundException("Student not found!"));

        // Convert student and post entities into response DTOs
        PostAuthorResponse author = new PostAuthorResponse(student);

        PostResponse response = new PostResponse(post, author);

        postResponses.add(response);
    }

    return postResponses;
}


public Post updatePost(Long id, PostUpdateRequest request) {

    Post post = postRepository.findById(id)
            .orElseThrow(() ->
                    new StudentNotFoundException("Post not found!"));

    post.setContent(request.getContent());
    post.setImageUrl(request.getImageUrl());

    Post updatedPost = postRepository.save(post);

    return updatedPost;
}

public void deletePost(Long id) {

    Post post = postRepository.findById(id)
            .orElseThrow(() ->
                    new StudentNotFoundException("Post not found!"));

    postRepository.delete(post);
}

}
