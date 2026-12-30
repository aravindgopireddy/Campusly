
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";

function StudyGroups() {
    const [groups, setGroups] = useState([]);
    const [memberships, setMemberships] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [busyGroupId, setBusyGroupId] = useState(null);

    const user = JSON.parse(
        localStorage.getItem("campuslyUser") || "{}"
    );

    const userId = user?.id;

    // Load study groups and membership information.
    async function fetchGroups() {
        try {
            setLoading(true);
            setError("");

            const groupData = await apiRequest("/api/study-groups");
            setGroups(groupData);

            const membershipData = {};

            for (const group of groupData) {
                const [count, joined] = await Promise.all([
                    apiRequest(`/api/group-members/${group.id}/count`),
                    apiRequest(
                        `/api/group-members/check?groupId=${group.id}`
                    )
                ]);

                membershipData[group.id] = {
                    count,
                    joined
                };
            }

            setMemberships(membershipData);

        } catch (err) {
            setError(err.message || "Unable to load study groups.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (userId) {
            fetchGroups();
        } else {
            setError("Please log in to view study groups.");
            setLoading(false);
        }
    }, [userId]);

    // Join or leave a group.
    async function handleMembership(groupId, currentlyJoined) {
        if (busyGroupId !== null) return;

        try {
            setBusyGroupId(groupId);

            if (currentlyJoined) {
                await apiRequest(
                    `/api/group-members/leave?groupId=${groupId}`,
                    { method: "DELETE" }
                );
            } else {
                await apiRequest(
                    `/api/group-members/join?groupId=${groupId}`,
                    { method: "POST" }
                );
            }

            const [count, joined] = await Promise.all([
                apiRequest(`/api/group-members/${groupId}/count`),
                apiRequest(
                    `/api/group-members/check?groupId=${groupId}`
                )
            ]);

            setMemberships((previous) => ({
                ...previous,
                [groupId]: {
                    count,
                    joined
                }
            }));

        } catch (err) {
            alert(err.message || "Unable to update group membership.");
        } finally {
            setBusyGroupId(null);
        }
    }

    return (
        <div className="study-groups-page">

            {/* Navigation */}
            <nav className="groups-nav">
                <Link to="/dashboard" className="groups-logo">
                    <span className="groups-logo-icon">C</span>
                    Campusly<span className="groups-logo-dot">.</span>
                </Link>

                <div className="groups-nav-links">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/profile">Profile</Link>
                </div>
            </nav>

            <main className="groups-main">

                {/* Hero */}
                <section className="groups-hero">
                    <div className="groups-hero-content">
                        <span className="groups-eyebrow">
                            LEARN TOGETHER. GROW TOGETHER.
                        </span>

                        <h1>
                            Find your <span>people.</span>
                        </h1>

                        <p>
                            Discover student communities, share knowledge
                            and build something great together.
                        </p>

                        <Link
                            to="/study-groups/create"
                            className="groups-create-btn"
                        >
                            <span>+</span> Create Study Group
                        </Link>
                    </div>

                    <div className="groups-hero-art">
                        <div className="groups-art-card groups-art-card-back">
                            <span>✦</span>
                        </div>

                        <div className="groups-art-card groups-art-card-front">
                            <div className="groups-art-people">
                                <span>J</span>
                                <span>D</span>
                                <span>C</span>
                            </div>

                            <strong>Better together.</strong>
                            <small>YOUR CAMPUS COMMUNITY</small>
                        </div>

                        <div className="groups-art-decoration">✳</div>
                    </div>
                </section>

                {/* Group collection */}
                <section className="groups-section">

                    <div className="groups-section-heading">
                        <div>
                            <span className="groups-section-kicker">
                                CAMPUS COMMUNITIES
                            </span>

                            <h2>Explore study groups</h2>

                            <p>
                                Find a community that matches your interests.
                            </p>
                        </div>

                        {!loading && !error && (
                            <span className="groups-count">
                                {groups.length}{" "}
                                {groups.length === 1 ? "GROUP" : "GROUPS"}
                            </span>
                        )}
                    </div>

                    {/* Loading */}
                    {loading && (
                        <div className="groups-state">
                            <div className="groups-spinner"></div>
                            <p>Discovering campus communities...</p>
                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && (
                        <div className="groups-state groups-error">
                            <div className="groups-state-icon">!</div>

                            <h3>Couldn't load study groups</h3>
                            <p>{error}</p>

                            <button onClick={fetchGroups}>
                                Try again
                            </button>
                        </div>
                    )}

                    {/* Empty state */}
                    {!loading && !error && groups.length === 0 && (
                        <div className="groups-empty">
                            <div className="groups-empty-icon">✧</div>

                            <span className="groups-section-kicker">
                                YOUR COMMUNITY STARTS HERE
                            </span>

                            <h3>No study groups yet.</h3>

                            <p>
                                Be the first to create a community
                                and bring students together.
                            </p>

                            <Link
                                to="/study-groups/create"
                                className="groups-create-btn"
                            >
                                + Create First Group
                            </Link>
                        </div>
                    )}

                    {/* Study group cards */}
                    {!loading && !error && groups.length > 0 && (
                        <div className="groups-grid">
                            {groups.map((group, index) => {
                                const membership = memberships[group.id];
                                const joined = membership?.joined;
                                const busy = busyGroupId === group.id;

                                const groupInitial = (
                                    group.groupName || "G"
                                ).charAt(0).toUpperCase();

                                return (
                                    <article
                                        className="group-card"
                                        key={group.id}
                                    >
                                        <div className="group-card-top">
                                            <div className={`group-icon group-icon-${index % 4}`}>
                                                {groupInitial}
                                            </div>

                                            <span className="group-card-number">
                                                GROUP {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>

                                        <h3>{group.groupName}</h3>

                                        {group.description && (
                                            <p className="group-description">
                                                {group.description}
                                            </p>
                                        )}

                                        <div className="group-creator">
                                            <span>CREATED BY</span>
                                            <strong>
                                                {group.creatorName || "Campusly Student"}
                                            </strong>
                                        </div>

                                        <div className="group-members">
                                            <div className="group-member-icon">
                                                <span>♟</span>
                                            </div>

                                            <span>
                                                {membership
                                                    ? `${membership.count} members`
                                                    : "Loading members..."}
                                            </span>
                                        </div>

                                        <div className="group-card-actions">
                                            <Link
                                                to={`/study-groups/${group.id}`}
                                                className="group-details-btn"
                                            >
                                                View Details <span>→</span>
                                            </Link>

                                            {membership && (
                                                <button
                                                    type="button"
                                                    className={
                                                        joined
                                                            ? "group-leave-btn"
                                                            : "group-join-btn"
                                                    }
                                                    onClick={() =>
                                                        handleMembership(
                                                            group.id,
                                                            joined
                                                        )
                                                    }
                                                    disabled={busy || busyGroupId !== null}
                                                >
                                                    {busy
                                                        ? "Please wait..."
                                                        : joined
                                                            ? "Leave Group"
                                                            : "Join Group"}
                                                </button>
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>

                {/* Footer */}
                <footer className="groups-footer">
                    <span>
                        Campusly<span className="groups-logo-dot">.</span>
                    </span>

                    <p>Made for campus connections.</p>
                </footer>

            </main>
        </div>
    );
}

export default StudyGroups;
