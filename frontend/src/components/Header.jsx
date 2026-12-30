
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";

function Header() {

    const [unreadCount, setUnreadCount] = useState(0);

    // Fetch unread notification count for logged-in users.
    useEffect(() => {
        const fetchUnreadCount = async () => {
            const token = localStorage.getItem("campuslyToken");

            if (!token) return;

            try {
                const count = await apiRequest(
                    "/api/notifications/unread-count"
                );

                setUnreadCount(Number(count) || 0);

            } catch (error) {
                console.error("Unable to fetch notification count:", error);
            }
        };

        fetchUnreadCount();
    }, []);

    return (
        <header className="campusly-header">

            <div className="brand">
                <span className="brand-icon">C.</span>
                <span className="brand-name">Campusly</span>
            </div>

            <nav className="header-nav">
                <Link to="/">Home</Link>
                <Link to="/explore">Explore</Link>
                <Link to="/groups">Groups</Link>

                <Link to="/notifications" className="notification-nav-link">
                    Notifications

                    {unreadCount > 0 && (
                        <span className="notification-badge">
                            {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                    )}
                </Link>
            </nav>

            <Link to="/login" className="login-button">
                Login
            </Link>

        </header>
    );
}

export default Header;
