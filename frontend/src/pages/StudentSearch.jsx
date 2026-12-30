
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";

function StudentSearch() {
    const [name, setName] = useState("");
    const [students, setStudents] = useState([]);
    const [followingIds, setFollowingIds] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState("");
    const [actionLoading, setActionLoading] = useState(null);

    // Load the students currently followed by the logged-in user.
    useEffect(() => {
        async function loadFollowing() {
            try {
                const data = await apiRequest("/api/follows/following");
                setFollowingIds(data.map((follow) => follow.followingId));
            } catch (err) {
                console.error("Could not load following list:", err);
            }
        }

        loadFollowing();
    }, []);

    // Search students by name.
    async function handleSearch(event) {
        event.preventDefault();
        if (!name.trim()) return;

        setLoading(true);
        setError("");
        setSearched(false);
        setStudents([]);

        try {
            const data = await apiRequest(
                `/api/search?name=${encodeURIComponent(name.trim())}`
            );
            setStudents(data);
            setSearched(true);
        } catch (err) {
            setError(err.message || "Search failed.");
        } finally {
            setLoading(false);
        }
    }

    // Follow or unfollow a student.
    async function handleFollow(studentId) {
        const isFollowing = followingIds.includes(studentId);

        setActionLoading(studentId);
        setError("");

        try {
            if (isFollowing) {
                await apiRequest(`/api/follows/${studentId}`, {
                    method: "DELETE"
                });

                setFollowingIds((previous) =>
                    previous.filter((id) => id !== studentId)
                );
            } else {
                await apiRequest(`/api/follows/${studentId}`, {
                    method: "POST"
                });

                setFollowingIds((previous) => [...previous, studentId]);
            }
        } catch (err) {
            setError(err.message || "Follow action failed.");
        } finally {
            setActionLoading(null);
        }
    }

    return (
        <div className="dashboard-page">
            <nav className="dashboard-nav">
                <Link to="/dashboard" className="register-logo">
                    Campusly
                </Link>
                <Link to="/dashboard">Back to Dashboard</Link>
            </nav>

            <main className="dashboard-content">
                <section className="dashboard-card">
                    <span className="form-eyebrow">CAMPUS NETWORK</span>
                    <h1>Find Students</h1>

                    <form className="profile-form" onSubmit={handleSearch}>
                        <label>
                            Student name
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter a name"
                                required
                            />
                        </label>

                        <button type="submit" disabled={loading}>
                            {loading ? "Searching..." : "Search"}
                        </button>
                    </form>

                    {error && <p role="alert">{error}</p>}
                </section>

                {searched && (
                    <section>
                        <h2>Search Results</h2>

                        {students.length === 0 && (
                            <p>No students found.</p>
                        )}

                        {students.map((student) => {
                            const isFollowing = followingIds.includes(student.id);

                            return (
                                <article
                                    key={student.id}
                                    className="dashboard-card"
                                >
                                    <h3>{student.fullName}</h3>
                                    <p>{student.bio || "No bio added yet."}</p>
                                    <small>{student.role}</small>

                                    <div style={{ marginTop: "12px" }}>
                                        <button
                                            type="button"
                                            onClick={() => handleFollow(student.id)}
                                            disabled={actionLoading === student.id}
                                        >
                                            {actionLoading === student.id
                                                ? "Please wait..."
                                                : isFollowing
                                                    ? "Unfollow"
                                                    : "Follow"}
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </section>
                )}
            </main>
        </div>
    );
}

export default StudentSearch;
