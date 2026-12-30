
package com.campusly.backend.service;

import com.campusly.backend.entity.Notification;
import com.campusly.backend.entity.Student;
import com.campusly.backend.repository.NotificationRepository;
import com.campusly.backend.repository.StudentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final StudentRepository studentRepository;

    public NotificationService(
            NotificationRepository notificationRepository,
            StudentRepository studentRepository) {
        this.notificationRepository = notificationRepository;
        this.studentRepository = studentRepository;
    }

    // Create a notification for a student
    public Notification createNotification(
            Long userId,
            String message,
            String notificationType) {

        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setMessage(message);
        notification.setNotificationType(notificationType);

        return notificationRepository.save(notification);
    }

    // Retrieve notifications for the logged-in student
    public List<Notification> getMyNotifications(String email) {

        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Student not found!"));

        return notificationRepository
                .findByUserIdOrderByCreatedAtDesc(student.getId());
    }

    // Count unread notifications
    public long getUnreadCount(String email) {

        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Student not found!"));

        return notificationRepository
                .countByUserIdAndIsReadFalse(student.getId());
    }

    // Mark a notification as read
    @Transactional
    public void markAsRead(Long notificationId, String email) {

        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Student not found!"));

        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new IllegalArgumentException("Notification not found!"));

        if (!notification.getUserId().equals(student.getId())) {
            throw new IllegalArgumentException("You cannot access this notification!");
        }

        notification.setRead(true);
    }

    // Mark all notifications as read
    @Transactional
    public void markAllAsRead(String email) {

        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Student not found!"));

        List<Notification> notifications =
                notificationRepository.findByUserIdOrderByCreatedAtDesc(student.getId());

        notifications.forEach(notification -> notification.setRead(true));
    }
}
