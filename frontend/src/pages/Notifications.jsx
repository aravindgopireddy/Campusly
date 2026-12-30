
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";

function Notifications() {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch notifications and unread count.
    const fetchNotifications = async () => {
        try {
            setError("");

            const [notificationData, countData] = await Promise.all([
                apiRequest("/api/notifications"),
                apiRequest("/api/notifications/unread-count")
            ]);

            setNotifications(notificationData);
            setUnreadCount(countData);

        } catch (err) {
            setError(err.message || "Unable to load notifications.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    // Mark an individual notification as read.
    const markAsRead = async (notificationId) => {
        try {
            await apiRequest(
                `/api/notifications/${notificationId}/read`,
                { method: "PUT" }
            );

            setNotifications(previous =>
                previous.map(notification =>
                    notification.id === notificationId
                        ? { ...notification, read: true }
                        : notification
                )
            );

            setUnreadCount(previous => Math.max(0, previous - 1));

        } catch (err) {
            alert(err.message || "Unable to mark notification as read.");
        }
    };

    // Mark every notification as read.
    const markAllAsRead = async () => {
        try {
            await apiRequest("/api/notifications/read-all", {
                method: "PUT"
            });

            setNotifications(previous =>
                previous.map(notification => ({
                    ...notification,
                    read: true
                }))
            );

            setUnreadCount(0);

        } catch (err) {
            alert(err.message || "Unable to mark all as read.");
        }
    };

    // Choose an icon based on notification type.
    const getNotificationIcon = (type) => {
        switch (type) {
            case "LIKE":
                return "♥";
            case "COMMENT":
                return "✉";
            case "FOLLOW":
                return "♙";
            default:
                return "✦";
        }
    };

    if (loading) {
        return (
            <div className="notifications-page">
                <div className="notifications-container">
                    <div className="notifications-loading">
                        <div className="loading-spinner"></div>
                        <p>Loading your notifications...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="notifications-page">
            <div className="notifications-container">

                {/* Page heading */}
                <div className="notifications-header">
                    <div>
                        <span className="notifications-eyebrow">
                            STAY CONNECTED
                        </span>

                        <h1>Your notifications</h1>

                        <p>
                            You have{" "}
                            <strong>{unreadCount}</strong>{" "}
                            unread notifications.
                        </p>
                    </div>

                    {unreadCount > 0 && (
                        <button
                            className="mark-all-button"
                            onClick={markAllAsRead}
                        >
                            ✓ Mark all as read
                        </button>
                    )}
                </div>

                {/* Error message */}
                {error && (
                    <div className="notification-error" role="alert">
                        {error}
                    </div>
                )}

                {/* Empty state */}
                {notifications.length === 0 ? (
                    <div className="empty-notifications">
                        <div className="empty-notifications-icon">
                            ✦
                        </div>

                        <span className="notifications-eyebrow">
                            ALL CAUGHT UP
                        </span>

                        <h2>You're all caught up!</h2>

                        <p>
                            Nothing new for now. When someone likes,
                            comments on your posts or follows you,
                            you'll find it here.
                        </p>

                        <Link to="/dashboard">
                            Explore your campus →
                        </Link>
                    </div>
                ) : (
                    <div className="notifications-section">

                        <div className="notifications-section-heading">
                            <h2>Recent activity</h2>
                            <span>{notifications.length} notifications</span>
                        </div>

                        <div className="notifications-list">
                            {notifications.map(notification => (
                                <div
                                    key={notification.id}
                                    className={`notification-card ${
                                        notification.read ? "read" : "unread"
                                    }`}
                                >
                                    <div className={`notification-icon ${
                                        notification.notificationType?.toLowerCase() || "default"
                                    }`}>
                                        {getNotificationIcon(
                                            notification.notificationType
                                        )}
                                    </div>

                                    <div className="notification-content">
                                        <p>{notification.message}</p>

                                        <small>
                                            {notification.createdAt
                                                ? new Date(
                                                    notification.createdAt
                                                ).toLocaleString()
                                                : "Recently"}
                                        </small>
                                    </div>

                                    {!notification.read && (
                                        <button
                                            className="mark-read-button"
                                            onClick={() =>
                                                markAsRead(notification.id)
                                            }
                                        >
                                            Mark as read
                                        </button>
                                    )}

                                    {notification.read && (
                                        <span className="read-label">
                                            Read
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Dashboard navigation */}
                <Link to="/dashboard" className="back-dashboard">
                    <span>←</span> Back to Dashboard
                </Link>

            </div>
        </div>
    );
}

export default Notifications;
