
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";

function StudyGroupDetails() {
    const { groupId } = useParams();
    const navigate = useNavigate();

    const [group, setGroup] = useState(null);
    const [members, setMembers] = useState([]);
    const [memberCount, setMemberCount] = useState(0);
    const [joined, setJoined] = useState(false);

    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");
    const [membershipLoading, setMembershipLoading] = useState(false);

    const [messages, setMessages] = useState([]);
    const [messageText, setMessageText] = useState("");
    const [sending, setSending] = useState(false);
    const [chatError, setChatError] = useState("");

    const user = JSON.parse(
        localStorage.getItem("campuslyUser") || "{}"
    );
    const userId = user?.id;

    // Load group information and members.
    useEffect(() => {
        async function fetchGroupDetails() {
            try {
                setLoading(true);
                setError("");

                const groupData = await apiRequest(
                    `/api/study-groups/${groupId}`
                );

                const memberData = await apiRequest(
                    `/api/group-members/${groupId}`
                );

                const count = await apiRequest(
                    `/api/group-members/${groupId}/count`
                );

                const membershipStatus = await apiRequest(
                    `/api/group-members/check?groupId=${groupId}`
                );

                setGroup(groupData);
                setMembers(memberData);
                setMemberCount(count);
                setJoined(membershipStatus);
            } catch (err) {
                setError(err.message || "Unable to load group details.");
            } finally {
                setLoading(false);
            }
        }

        if (userId) {
            fetchGroupDetails();
        } else {
            setError("Please log in to view group details.");
            setLoading(false);
        }
    }, [groupId, userId]);

    // Refresh group messages while the user is a member.
    useEffect(() => {
        if (!joined) {
            setMessages([]);
            return;
        }

        let active = true;

        async function fetchMessages() {
            try {
                const data = await apiRequest(
                    `/api/study-groups/${groupId}/messages`
                );

                if (active) {
                    setMessages(data);
                    setChatError("");
                }
            } catch (err) {
                if (active) {
                    setChatError(err.message);
                }
            }
        }

        fetchMessages();

        const intervalId = setInterval(fetchMessages, 3000);

        return () => {
            active = false;
            clearInterval(intervalId);
        };
    }, [groupId, joined]);

    // Send a group chat message.
    async function handleSendMessage(event) {
        event.preventDefault();

        const trimmedMessage = messageText.trim();

        if (!trimmedMessage || sending) return;

        try {
            setSending(true);
            setChatError("");

            await apiRequest(
                `/api/study-groups/${groupId}/messages`,
                {
                    method: "POST",
                    body: JSON.stringify({
                        message: trimmedMessage
                    })
                }
            );

            setMessageText("");

            const updatedMessages = await apiRequest(
                `/api/study-groups/${groupId}/messages`
            );

            setMessages(updatedMessages);
        } catch (err) {
            setChatError(err.message);
        } finally {
            setSending(false);
        }
    }

    // Join or leave the study group.
    async function handleMembership() {
        if (membershipLoading) return;

        try {
            setMembershipLoading(true);

            if (joined) {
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

            const [updatedMembers, updatedCount, updatedStatus] =
                await Promise.all([
                    apiRequest(`/api/group-members/${groupId}`),
                    apiRequest(`/api/group-members/${groupId}/count`),
                    apiRequest(
                        `/api/group-members/check?groupId=${groupId}`
                    )
                ]);

            setMembers(updatedMembers);
            setMemberCount(updatedCount);
            setJoined(updatedStatus);
        } catch (err) {
            alert(err.message);
        } finally {
            setMembershipLoading(false);
        }
    }

    // Delete the group after creator confirmation.
    async function handleDeleteGroup() {
        const confirmed = window.confirm(
            "Are you sure you want to delete this study group? This action cannot be undone."
        );

        if (!confirmed) return;

        try {
            setDeleting(true);
            setError("");

            await apiRequest(`/api/study-groups/${groupId}`, {
                method: "DELETE"
            });

            navigate("/study-groups");
        } catch (err) {
            setError(err.message);
            setDeleting(false);
        }
    }

    const isCreator =
        group && String(group.createdBy) === String(userId);

    return (
        <main className="group-details-page">

            <Link to="/study-groups" className="group-back-link">
                <span>←</span> Back to Study Groups
            </Link>

            <header className="group-page-heading">
                <span className="group-eyebrow">CAMPUSLY COMMUNITY</span>
                <h1>Study Group <span>Details.</span></h1>
                <p>Connect, collaborate and learn together.</p>
            </header>

            {loading && (
                <div className="group-loading">
                    <div className="group-spinner"></div>
                    <p>Loading group details...</p>
                </div>
            )}

            {error && (
                <div className="group-error">
                    {error}
                </div>
            )}

            {!loading && !error && group && (
                <>
                    {/* Group information */}
                    <section className="group-info-card">

                        <div className="group-info-top">
                            <div className="group-info-icon">✦</div>

                            <div className="group-info-title">
                                <span className="group-eyebrow">
                                    STUDY COMMUNITY
                                </span>
                                <h2>{group.groupName}</h2>
                            </div>

                            <span className="group-id-badge">
                                GROUP #{group.id}
                            </span>
                        </div>

                        <p className="group-description">
                            {group.description}
                        </p>

                        <div className="group-metadata">

                            <div className="group-meta-item">
                                <span>Created by</span>
                                <strong>{group.creatorName}</strong>
                                <span className="group-admin-badge">
                                    ADMIN
                                </span>
                            </div>

                            <div className="group-meta-item">
                                <span>Created</span>
                                <strong>
                                    {group.createdAt
                                        ? new Date(group.createdAt).toLocaleDateString()
                                        : "Recently"}
                                </strong>
                            </div>

                            <div className="group-meta-item">
                                <span>Members</span>
                                <strong>👥 {memberCount}</strong>
                            </div>

                        </div>

                        <div className="group-info-actions">

                            <button
                                className={joined
                                    ? "group-leave-btn"
                                    : "group-join-btn"}
                                onClick={handleMembership}
                                disabled={membershipLoading}
                            >
                                {membershipLoading
                                    ? "Please wait..."
                                    : joined
                                        ? "Leave Group"
                                        : "Join Group"}
                            </button>

                            {isCreator && (
                                <>
                                    <Link
                                        to={`/study-groups/${groupId}/edit`}
                                        className="group-edit-btn"
                                    >
                                        Edit Group
                                    </Link>

                                    <button
                                        className="group-delete-btn"
                                        onClick={handleDeleteGroup}
                                        disabled={deleting}
                                    >
                                        {deleting ? "Deleting..." : "Delete Group"}
                                    </button>
                                </>
                            )}

                        </div>
                    </section>

                    {/* Compact group members */}
                    <section className="group-members-section">

                        <div className="group-section-heading">
                            <div>
                                <span className="group-eyebrow">
                                    THE COMMUNITY
                                </span>
                                <h2>Group Members</h2>
                            </div>

                            <span className="group-member-count">
                                {memberCount} MEMBERS
                            </span>
                        </div>

                        {members.length === 0 ? (
                            <div className="group-empty-members">
                                <span>👥</span>
                                <h3>No members yet</h3>
                                <p>Be the first to join this community.</p>
                            </div>
                        ) : (
                            <div className="group-members-grid">

                                {members.map((member) => (
                                    <article
                                        className="group-member-card"
                                        key={member.id}
                                    >

                                        {member.profileImageUrl ? (
                                            <img
                                                src={member.profileImageUrl}
                                                alt={member.fullName}
                                                className="group-member-avatar"
                                            />
                                        ) : (
                                            <div className="group-member-avatar group-member-placeholder">
                                                {(member.fullName || "C")
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>
                                        )}

                                        <div className="group-member-info">
                                            <h3>{member.fullName}</h3>
                                            <p>{member.email}</p>

                                            <div className="group-member-bottom">
                                                <span className="group-member-role">
                                                    {member.role || "STUDENT"}
                                                </span>

                                                <small>
                                                    Joined {member.joinedAt
                                                        ? new Date(
                                                            member.joinedAt
                                                        ).toLocaleDateString()
                                                        : "Recently"}
                                                </small>
                                            </div>
                                        </div>

                                    </article>
                                ))}

                            </div>
                        )}
                    </section>

                    {/* Group chat */}
                    <section className="group-chat-section">

                        <div className="group-chat-heading">
                            <div className="group-chat-icon">💬</div>
                            <div>
                                <span className="group-eyebrow">
                                    STAY CONNECTED
                                </span>
                                <h2>Group Chat</h2>
                                <p>Share ideas and talk with your group.</p>
                            </div>
                        </div>

                        {!joined ? (
                            <div className="group-chat-locked">
                                <span>🔒</span>
                                <h3>Join the conversation</h3>
                                <p>
                                    Become a member of this group to view
                                    and send messages.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="group-chat-messages">

                                    {messages.length === 0 && (
                                        <div className="group-chat-empty">
                                            <span>✦</span>
                                            <p>
                                                No messages yet. Start the
                                                conversation!
                                            </p>
                                        </div>
                                    )}

                                    {messages.map((message) => {
                                        const ownMessage =
                                            Number(message.senderId) ===
                                            Number(userId);

                                        return (
                                            <div
                                                key={message.id}
                                                className={`group-message-row ${
                                                    ownMessage
                                                        ? "own-message"
                                                        : ""
                                                }`}
                                            >
                                                <div className="group-message-bubble">

                                                    <strong>
                                                        {ownMessage
                                                            ? "You"
                                                            : message.senderName}
                                                    </strong>

                                                    <p>{message.message}</p>

                                                    <small>
                                                        {message.sentAt
                                                            ? new Date(
                                                                message.sentAt
                                                            ).toLocaleTimeString(
                                                                [],
                                                                {
                                                                    hour: "2-digit",
                                                                    minute: "2-digit"
                                                                }
                                                            )
                                                            : ""}
                                                    </small>

                                                </div>
                                            </div>
                                        );
                                    })}

                                </div>

                                {chatError && (
                                    <p className="group-chat-error">
                                        {chatError}
                                    </p>
                                )}

                                <form
                                    className="group-chat-form"
                                    onSubmit={handleSendMessage}
                                >
                                    <input
                                        type="text"
                                        value={messageText}
                                        onChange={(event) =>
                                            setMessageText(event.target.value)
                                        }
                                        placeholder="Write a message..."
                                        maxLength={2000}
                                    />

                                    <button
                                        type="submit"
                                        disabled={
                                            sending || !messageText.trim()
                                        }
                                    >
                                        {sending ? "Sending..." : "Send"}
                                        <span>➤</span>
                                    </button>
                                </form>

                                <p className="group-chat-note">
                                    Messages refresh automatically every
                                    3 seconds.
                                </p>
                            </>
                        )}

                    </section>
                </>
            )}
        </main>
    );
}

export default StudyGroupDetails;
