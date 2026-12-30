
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";
import PostInteractions from "../components/PostInteractions";

function SavedPosts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [removingId, setRemovingId] = useState(null);

    // Load saved posts.
    const fetchSavedPosts = async () => {
        try {
            setLoading(true);
            setError("");

            const [bookmarks, allPosts] = await Promise.all([
                apiRequest("/api/bookmarks"),
                apiRequest("/api/posts")
            ]);

            const savedIds = new Set(
                bookmarks.map((bookmark) => String(bookmark.postId))
            );

            setPosts(
                allPosts.filter((post) => savedIds.has(String(post.id)))
            );
        } catch (err) {
            setError(err.message || "Unable to load saved posts.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSavedPosts();
    }, []);

    // Remove a bookmark.
    const handleRemoveBookmark = async (postId) => {
        try {
            setRemovingId(postId);

            await apiRequest(`/api/bookmarks/${postId}`, {
                method: "DELETE"
            });

            setPosts((previousPosts) =>
                previousPosts.filter(
                    (post) => String(post.id) !== String(postId)
                )
            );
        } catch (err) {
            alert(err.message || "Unable to remove bookmark.");
        } finally {
            setRemovingId(null);
        }
    };

    return (
        <div className="saved-page">

            {/* Navigation */}
            <nav className="saved-nav">
                <Link to="/dashboard" className="saved-logo">
                    <span className="saved-logo-icon">C</span>
                    Campusly<span className="saved-logo-dot">.</span>
                </Link>

                <div className="saved-nav-links">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/profile">Profile</Link>
                </div>
            </nav>

            <main className="saved-main">

                {/* Hero */}
                <section className="saved-hero">
                    <div className="saved-hero-text">
                        <span className="saved-eyebrow">
                            YOUR PERSONAL COLLECTION
                        </span>

                        <h1>
                            Saved <span>Posts.</span>
                        </h1>

                        <p>
                            Your favorite campus moments, ideas and
                            conversations, all in one place.
                        </p>
                    </div>

                    <div className="saved-hero-art">
                        <div className="saved-art-circle">
                            <span>✦</span>
                        </div>

                        <div className="saved-art-label">
                            YOUR COLLECTION
                        </div>
                    </div>
                </section>

                {/* Collection */}
                <section className="saved-section">
                    <div className="saved-section-heading">
                        <div>
                            <span className="saved-section-kicker">
                                BOOKMARK LIBRARY
                            </span>

                            <h2>Your collection</h2>
                        </div>

                        {!loading && !error && (
                            <span className="saved-count">
                                {posts.length}{" "}
                                {posts.length === 1 ? "POST" : "POSTS"}
                            </span>
                        )}
                    </div>

                    {/* Loading */}
                    {loading && (
                        <div className="saved-state">
                            <div className="saved-spinner"></div>
                            <p>Gathering your saved posts...</p>
                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && (
                        <div className="saved-state saved-error">
                            <span className="saved-state-icon">!</span>
                            <h3>Couldn't load your collection</h3>
                            <p>{error}</p>

                            <button onClick={fetchSavedPosts}>
                                Try again
                            </button>
                        </div>
                    )}

                    {/* Empty collection */}
                    {!loading && !error && posts.length === 0 && (
                        <div className="saved-empty">
                            <div className="saved-empty-icon">◇</div>

                            <span className="saved-section-kicker">
                                NOTHING SAVED YET
                            </span>

                            <h3>Your collection starts here.</h3>

                            <p>
                                When you find a post worth keeping,
                                bookmark it and it will appear here.
                            </p>

                            <Link
                                to="/dashboard"
                                className="saved-explore-btn"
                            >
                                Explore Campusly <span>→</span>
                            </Link>
                        </div>
                    )}

                    {/* Saved posts */}
                    {!loading && !error && posts.length > 0 && (
                        <div className="saved-posts-list">
                            {posts.map((post) => {
                                const authorName =
                                    post.author?.fullName ||
                                    post.authorName ||
                                    post.fullName ||
                                    "Campusly Student";

                                return (
                                    <article
                                        className="saved-post-card"
                                        key={post.id}
                                    >
                                        <div className="saved-post-top">
                                            <div className="saved-author">
                                                <div className="saved-avatar">
                                                    {authorName
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <div className="saved-author-info">
                                                    <h3>{authorName}</h3>
                                                    <span>
                                                        Campusly community
                                                    </span>
                                                </div>
                                            </div>

                                            <span className="saved-bookmark-label">
                                                <span>◆</span> SAVED
                                            </span>
                                        </div>

                                        <div className="saved-post-content">
                                            <p>{post.content}</p>

                                            {post.imageUrl && (
                                                <img
                                                    src={post.imageUrl}
                                                    alt="Saved post"
                                                    className="saved-post-image"
                                                />
                                            )}
                                        </div>

                                        <div className="saved-post-footer">
                                            <PostInteractions
                                                postId={post.id}
                                            />

                                            <button
                                                type="button"
                                                className="saved-remove-btn"
                                                onClick={() =>
                                                    handleRemoveBookmark(post.id)
                                                }
                                                disabled={
                                                    removingId === post.id
                                                }
                                            >
                                                {removingId === post.id
                                                    ? "Removing..."
                                                    : "Remove saved"}
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>

                {/* Footer */}
                <footer className="saved-footer">
                    <span>
                        Campusly<span className="saved-logo-dot">.</span>
                    </span>

                    <p>Made for campus connections.</p>
                </footer>

            </main>
        </div>
    );
}

export default SavedPosts;
