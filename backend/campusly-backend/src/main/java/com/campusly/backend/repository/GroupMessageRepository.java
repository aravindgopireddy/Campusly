
package com.campusly.backend.repository;

import com.campusly.backend.entity.GroupMessage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GroupMessageRepository
        extends JpaRepository<GroupMessage, Long> {

    // Fetch messages belonging to a particular study group.
    List<GroupMessage> findByGroupIdOrderBySentAtAsc(Long groupId);
}
