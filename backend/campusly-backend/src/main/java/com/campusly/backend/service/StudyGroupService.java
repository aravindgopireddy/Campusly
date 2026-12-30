
package com.campusly.backend.service;

import com.campusly.backend.dto.StudyGroupRequest;
import com.campusly.backend.dto.StudyGroupResponse;
import com.campusly.backend.entity.StudyGroup;
import com.campusly.backend.entity.Student;
import com.campusly.backend.repository.StudyGroupRepository;
import com.campusly.backend.repository.StudentRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudyGroupService {

    private final StudyGroupRepository groupRepository;
    private final StudentRepository studentRepository;

    // Inject both repositories.
    public StudyGroupService(
            StudyGroupRepository groupRepository,
            StudentRepository studentRepository) {

        this.groupRepository = groupRepository;
        this.studentRepository = studentRepository;
    }

    // Find the creator and convert a group into its response DTO.
    private StudyGroupResponse convertToResponse(StudyGroup group) {

        Student creator = studentRepository.findById(group.getCreatedBy())
                .orElseThrow(() ->
                        new IllegalArgumentException("Group creator not found!")
                );

        return new StudyGroupResponse(group, creator.getFullName());
    }

    // Read all groups.
    public List<StudyGroupResponse> getAllGroups() {

        return groupRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Find one group.
    public StudyGroupResponse getGroupById(Long id) {

        StudyGroup group = groupRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Study group not found!")
                );

        return convertToResponse(group);
    }

    // Create a new group.
   // Create a group using the authenticated student's email.
public StudyGroupResponse createGroup(
        StudyGroupRequest request, String loggedInEmail) {

    // Find the authenticated student in the database.
    Student student = studentRepository.findByEmail(loggedInEmail)
            .orElseThrow(() ->
                    new IllegalArgumentException("Student not found!")
            );

    // Create the new study group.
    StudyGroup group = new StudyGroup();
    group.setGroupName(request.getGroupName().trim());
    group.setDescription(request.getDescription());

    // Assign the actual logged-in student's ID.
    group.setCreatedBy(student.getId());

    // Save the group.
    StudyGroup savedGroup = groupRepository.save(group);

    return convertToResponse(savedGroup);
}

    // Update a group only if the logged-in student created it.
    public StudyGroupResponse updateGroup(
            Long groupId,
            StudyGroupRequest request,
            String loggedInEmail) {

        // Find the student using the authenticated email.
        Student student = studentRepository.findByEmail(loggedInEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Student not found!")
                );

        // Find the group.
        StudyGroup group = groupRepository.findById(groupId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Study group not found!")
                );

        // Check whether this student is the creator.
        if (!group.getCreatedBy().equals(student.getId())) {
            throw new IllegalArgumentException(
                    "Only the group creator can edit this group!"
            );
        }

        // Update group information.
        group.setGroupName(request.getGroupName().trim());
        group.setDescription(request.getDescription());

        // Save and return the updated group.
        StudyGroup updatedGroup = groupRepository.save(group);

        return convertToResponse(updatedGroup);
    }

    // Delete a study group only if the logged-in student created it.
public void deleteGroup(Long groupId, String loggedInEmail) {

    // Find the logged-in student
    Student student = studentRepository.findByEmail(loggedInEmail)
            .orElseThrow(() -> new IllegalArgumentException("Student not found!"));

    // Find the study group
    StudyGroup group = groupRepository.findById(groupId)
            .orElseThrow(() -> new IllegalArgumentException("Study group not found!"));

    // Verify that the logged-in student is the creator
    if (!group.getCreatedBy().equals(student.getId())) {
        throw new IllegalArgumentException("Only the group creator can delete this group!");
    }

    // Delete the group from the database
    groupRepository.delete(group);
}
}
