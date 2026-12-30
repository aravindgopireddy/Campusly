
package com.campusly.backend.controller;

import com.campusly.backend.dto.StudyGroupRequest;
import com.campusly.backend.dto.StudyGroupResponse;
import com.campusly.backend.service.StudyGroupService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import java.util.List;

@RestController
@RequestMapping("/api/study-groups")
public class StudyGroupController {

    private final StudyGroupService groupService;

    public StudyGroupController(StudyGroupService groupService) {
        this.groupService = groupService;
    }

    // Get all study groups.
    @GetMapping
    public List<StudyGroupResponse> getAllGroups() {
        return groupService.getAllGroups();
    }

    // Get one study group.
    @GetMapping("/{id}")
    public StudyGroupResponse getGroupById(@PathVariable Long id) {
        return groupService.getGroupById(id);
    }

    // Create a new study group.
// Create a group using the authenticated student's identity.
@PostMapping
@ResponseStatus(HttpStatus.CREATED)
public StudyGroupResponse createGroup(
        @Valid @RequestBody StudyGroupRequest request,
        Authentication authentication) {

    return groupService.createGroup(
            request,
            authentication.getName()
    );
}

    // Update a group using the authenticated student's identity.
    @PutMapping("/{id}")
    public ResponseEntity<StudyGroupResponse> updateGroup(
            @PathVariable Long id,
            @Valid @RequestBody StudyGroupRequest request,
            Authentication authentication) {

        StudyGroupResponse response = groupService.updateGroup(
                id,
                request,
                authentication.getName()
        );

        return ResponseEntity.ok(response);
    }

    // Delete a group using the authenticated student's identity.
@DeleteMapping("/{id}")
public ResponseEntity<Void> deleteGroup(
        @PathVariable Long id,
        Authentication authentication) {

    groupService.deleteGroup(id, authentication.getName());

    return ResponseEntity.noContent().build();
}
}
