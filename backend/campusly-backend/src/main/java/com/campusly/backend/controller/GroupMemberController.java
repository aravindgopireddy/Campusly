
package com.campusly.backend.controller;

import com.campusly.backend.dto.GroupMemberResponse;
import com.campusly.backend.entity.GroupMember;
import com.campusly.backend.service.GroupMemberService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/group-members")
public class GroupMemberController {

    private final GroupMemberService groupMemberService;

    public GroupMemberController(GroupMemberService groupMemberService) {
        this.groupMemberService = groupMemberService;
    }

    // Join using the authenticated student's identity.
    @PostMapping("/join")
    public ResponseEntity<?> joinGroup(
            @RequestParam Long groupId,
            Authentication authentication) {

        GroupMember member = groupMemberService.joinGroup(
                groupId,
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(member);
    }

    // Leave using the authenticated student's identity.
    @DeleteMapping("/leave")
    public ResponseEntity<?> leaveGroup(
            @RequestParam Long groupId,
            Authentication authentication) {

        groupMemberService.leaveGroup(
                groupId,
                authentication.getName()
        );

        return ResponseEntity.ok(
                Map.of("message", "You left the study group!")
        );
    }

    // Get all group members with their student details.
    @GetMapping("/{groupId}")
    public ResponseEntity<List<GroupMemberResponse>> getGroupMembers(
            @PathVariable Long groupId) {

        return ResponseEntity.ok(
                groupMemberService.getGroupMembers(groupId)
        );
    }

    // Get member count.
    @GetMapping("/{groupId}/count")
    public ResponseEntity<Long> getMemberCount(
            @PathVariable Long groupId) {

        return ResponseEntity.ok(
                groupMemberService.getMemberCount(groupId)
        );
    }

    // Check the authenticated student's membership.
    @GetMapping("/check")
    public ResponseEntity<Boolean> checkMembership(
            @RequestParam Long groupId,
            Authentication authentication) {

        return ResponseEntity.ok(
                groupMemberService.hasJoined(
                        groupId,
                        authentication.getName()
                )
        );
    }
}
