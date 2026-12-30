
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";
import PostInteractions from "../components/PostInteractions";

function Dashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("campuslyUser") || "{}"
    );

    const [posts, setPosts] = useState([]);
    const [bookmarkedIds, setBookmarkedIds] = useState([]);
    const [bookmarkingId, setBookmarkingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [content, setContent] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [posting, setPosting] = useState(false);
    const [formError, setFormError] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [editContent, setEditContent] = useState("");
    const [editImageUrl, setEditImageUrl] = useState("");
    const [saving, setSaving] = useState(false);
    const [editError, setEditError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    const [unreadCount, setUnreadCount] = useState(0);

    async function fetchPosts() {
        try {
            const data = await apiRequest("/api/posts");
            setPosts(data);
            setError("");
        } catch (err) {
            setError(err.message || "Unable to load posts.");
        } finally {
            setLoading(false);
        }
    }

    async function fetchBookmarks() {
        try {
            const data = await apiRequest("/api/bookmarks");
            setBookmarkedIds(
                data.map((bookmark) => bookmark.postId)
            );
        } catch (err) {
            console.error("Unable to load bookmarks:", err);
        }
    }

    async function fetchUnreadCount() {
        try {
            const count = await apiRequest(
                "/api/notifications/unread-count"
            );
            setUnreadCount(Number(count) || 0);
        } catch (err) {
            console.error("Unable to load notifications:", err);
        }
    }

    useEffect(() => {
        fetchPosts();
        fetchBookmarks();
        fetchUnreadCount();
    }, []);

    async function handleCreatePost(event) {
        event.preventDefault();

        if (!content.trim() || posting) return;

        setPosting(true);
        setFormError("");

        try {
            await apiRequest("/api/posts", {
                method: "POST",
                body: JSON.stringify({
                    userId: user.id,
                    content: content.trim(),
                    imageUrl: imageUrl.trim() || null
                })
            });

            setContent("");
            setImageUrl("");
            await fetchPosts();
        } catch (err) {
            setFormError(err.message || "Unable to create post.");
        } finally {
            setPosting(false);
        }
    }

    async function handleBookmark(postId) {
        if (bookmarkingId !== null) return;

        const isBookmarked = bookmarkedIds.includes(postId);
        setBookmarkingId(postId);

        try {
            if (isBookmarked) {
                await apiRequest(`/api/bookmarks/${postId}`, {
                    method: "DELETE"
                });

                setBookmarkedIds((previous) =>
                    previous.filter((id) => id !== postId)
                );
            } else {
                await apiRequest(`/api/bookmarks/${postId}`, {
                    method: "POST"
                });

                setBookmarkedIds((previous) => [...previous, postId]);
            }
        } catch (err) {
            setError(err.message || "Unable to update bookmark.");
        } finally {
            setBookmarkingId(null);
        }
    }

    function startEdit(post) {
        setEditingId(post.id);
        setEditContent(post.content || "");
        setEditImageUrl(post.imageUrl || "");
        setEditError("");
    }

    function cancelEdit() {
        setEditingId(null);
        setEditContent("");
        setEditImageUrl("");
        setEditError("");
    }

    async function handleSaveEdit(event, postId) {
        event.preventDefault();

        if (!editContent.trim() || saving) return;

        setSaving(true);
        setEditError("");

        try {
            await apiRequest(`/api/posts/${postId}`, {
                method: "PUT",
                body: JSON.stringify({
                    content: editContent.trim(),
                    imageUrl: editImageUrl.trim() || null
                })
            });

            cancelEdit();
            await fetchPosts();
        } catch (err) {
            setEditError(err.message || "Unable to update post.");
        } finally {
            setSaving(false);
        }
    }

    async function handleDeletePost(postId) {
        if (deletingId !== null) return;

        if (!window.confirm("Delete this post? This cannot be undone.")) {
            return;
        }

        setDeletingId(postId);
        setError("");

        try {
            await apiRequest(`/api/posts/${postId}`, {
                method: "DELETE"
            });

            await fetchPosts();
        } catch (err) {
            setError(err.message || "Unable to delete post.");
        } finally {
            setDeletingId(null);
        }
    }

    function handleLogout() {
        localStorage.removeItem("campuslyToken");
        localStorage.removeItem("campuslyUser");
        navigate("/login");
    }

    return (
        <div className="dashboard-page">

            <nav className="dashboard-nav">
                <Link to="/dashboard" className="dashboard-logo">
                    <span className="dashboard-logo-icon">C</span>
                    Campusly
                </Link>

                <div className="dashboard-nav-links">
                    <Link to="/profile">My Profile</Link>
                    <Link to="/search">Find Students</Link>
                    <Link to="/study-groups/create">Create Group</Link>
                    <Link to="/study-groups">Study Groups</Link>
                    <Link to="/saved-posts">Saved Posts</Link>

                    <Link
                        to="/notifications"
                        className="dashboard-notification-link"
                    >
                        Notifications

                        {unreadCount > 0 && (
                            <span className="notification-badge">
                                {unreadCount > 99 ? "99+" : unreadCount}
                            </span>
                        )}
                    </Link>

                    <button
                        type="button"
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </nav>

            <main className="dashboard-content">

                <section className="dashboard-welcome">
                    <span className="form-eyebrow">
                        YOUR CAMPUS. YOUR COMMUNITY.
                    </span>

                    <h1>
                        Welcome back,{" "}
                        <span>{user.fullName || "Student"}</span>
                    </h1>

                    <p>
                        Connect with students, share your thoughts,
                        discover study groups, and stay updated with
                        your campus community.
                    </p>
                </section>

                <section className="dashboard-card create-post-card">
                    <div className="section-heading">
                        <div>
                            <span className="section-kicker">SHARE SOMETHING</span>
                            <h2>Create a post</h2>
                        </div>
                        <span className="create-post-icon">✦</span>
                    </div>

                    <form
                        className="create-post-form"
                        onSubmit={handleCreatePost}
                    >
                        <textarea
                            aria-label="Post content"
                            placeholder="What's happening on campus?"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows={4}
                            required
                        />

                        <input
                            type="url"
                            aria-label="Image URL"
                            placeholder="Add an image URL (optional)"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                        />

                        {formError && (
                            <p className="dashboard-error" role="alert">
                                {formError}
                            </p>
                        )}

                        <div className="create-post-footer">
                            <span>Share something with your community.</span>

                            <button
                                type="submit"
                                disabled={posting || !content.trim()}
                            >
                                {posting ? "Publishing..." : "Publish Post"}
                                {!posting && <span> ↗</span>}
                            </button>
                        </div>
                    </form>
                </section>

                <section className="campus-feed">
                    <div className="feed-heading">
                        <div>
                            <span className="section-kicker">STAY CONNECTED</span>
                            <h2>Campus Feed</h2>
                        </div>

                        <span className="feed-count">
                            {posts.length} {posts.length === 1 ? "post" : "posts"}
                        </span>
                    </div>

                    {loading && (
                        <div className="feed-state">
                            <div className="loading-spinner"></div>
                            <p>Loading your campus feed...</p>
                        </div>
                    )}

                    {error && (
                        <div className="feed-state feed-error" role="alert">
                            {error}
                        </div>
                    )}

                    {!loading && !error && posts.length === 0 && (
                        <div className="feed-state empty-feed">
                            <div className="empty-feed-icon">✦</div>
                            <h3>Your campus feed is waiting!</h3>
                            <p>
                                Be the first to share something with
                                your campus community.
                            </p>
                        </div>
                    )}

                    {!loading && !error && posts.map((post) => {
                        const isBookmarked =
                            bookmarkedIds.includes(post.id);

                        const isOwner =
                            user.id != null &&
                            post.author?.id != null &&
                            String(post.author.id) === String(user.id);

                        return (
                            <article
                                key={post.id}
                                className="dashboard-card post-card"
                            >
                                <div className="post-author">
                                    {post.author?.profileImageUrl ? (
                                        <img
                                            src={post.author.profileImageUrl}
                                            alt="Student profile"
                                        />
                                    ) : (
                                        <div className="post-avatar-placeholder">
                                            {(post.author?.fullName || "S")
                                                .charAt(0)
                                                .toUpperCase()}
                                        </div>
                                    )}

                                    <div className="post-author-info">
                                        <strong>
                                            {post.author?.fullName || "Student"}
                                        </strong>
                                        <span>Campusly student</span>
                                    </div>
                                </div>

                                {editingId === post.id ? (
                                    <form
                                        className="edit-post-form"
                                        onSubmit={(e) =>
                                            handleSaveEdit(e, post.id)
                                        }
                                    >
                                        <textarea
                                            aria-label="Edit post content"
                                            value={editContent}
                                            onChange={(e) =>
                                                setEditContent(e.target.value)
                                            }
                                            rows={4}
                                            required
                                        />

                                        <input
                                            type="url"
                                            aria-label="Edit image URL"
                                            placeholder="Image URL (optional)"
                                            value={editImageUrl}
                                            onChange={(e) =>
                                                setEditImageUrl(e.target.value)
                                            }
                                        />

                                        {editError && (
                                            <p className="dashboard-error" role="alert">
                                                {editError}
                                            </p>
                                        )}

                                        <div className="post-owner-actions">
                                            <button
                                                type="submit"
                                                className="primary-action"
                                                disabled={saving || !editContent.trim()}
                                            >
                                                {saving ? "Saving..." : "Save Changes"}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={cancelEdit}
                                                disabled={saving}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <>
                                        <p className="post-content">
                                            {post.content}
                                        </p>

                                        {post.imageUrl && (
                                            <img
                                                className="post-image"
                                                src={post.imageUrl}
                                                alt="Post attachment"
                                                loading="lazy"
                                            />
                                        )}

                                        {isOwner && (
                                            <div className="post-owner-actions">
                                                <button
                                                    type="button"
                                                    onClick={() => startEdit(post)}
                                                    disabled={deletingId !== null}
                                                >
                                                    Edit Post
                                                </button>

                                                <button
                                                    type="button"
                                                    className="delete-post-button"
                                                    onClick={() =>
                                                        handleDeletePost(post.id)
                                                    }
                                                    disabled={deletingId !== null}
                                                >
                                                    {deletingId === post.id
                                                        ? "Deleting..."
                                                        : "Delete Post"}
                                                </button>
                                            </div>
                                        )}
                                    </>
                                )}

                                <div className="post-meta-row">
                                    {post.createdAt && (
                                        <small>
                                            {new Date(post.createdAt).toLocaleString()}
                                        </small>
                                    )}

                                    <button
                                        type="button"
                                        className={`bookmark-button ${
                                            isBookmarked ? "is-bookmarked" : ""
                                        }`}
                                        onClick={() => handleBookmark(post.id)}
                                        disabled={bookmarkingId !== null}
                                    >
                                        {bookmarkingId === post.id
                                            ? "Please wait..."
                                            : isBookmarked
                                                ? "★ Saved"
                                                : "☆ Save Post"}
                                    </button>
                                </div>

                                <PostInteractions postId={post.id} />
                            </article>
                        );
                    })}
                </section>
            </main>
        </div>
    );
}

export default Dashboard;
