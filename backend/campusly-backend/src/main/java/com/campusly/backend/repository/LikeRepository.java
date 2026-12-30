
package com.campusly.backend.repository;

import com.campusly.backend.entity.Like;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LikeRepository extends JpaRepository<Like, Long> {

    boolean existsByUserIdAndPostId(Long userId, Long postId);

    List<Like> findByPostId(Long postId);

    void deleteByUserIdAndPostId(Long userId, Long postId);

}