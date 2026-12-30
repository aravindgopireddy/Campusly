
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

function PostInteractions({ postId }) {

    const user = JSON.parse(
        localStorage.getItem("campuslyUser") || "{}"
    );

    const [likes, setLikes] = useState([]);
    const [comments, setComments] = useState([]);
    const [content, setContent] = useState("");

    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Store the content currently being reported.
    const [reportTarget, setReportTarget] = useState(null);
    const [reportReason, setReportReason] = useState("");

    // Load likes and comments.
    async function loadInteractions() {

        const [likeData, commentData] = await Promise.all([
            apiRequest(`/api/posts/${postId}/likes`),
            apiRequest(`/api/posts/${postId}/comments`)
        ]);

        setLikes(likeData);
        setComments(commentData);
    }

    useEffect(() => {
        loadInteractions().catch((err) => {
            setError(err.message);
        });
    }, [postId]);

    const liked = likes.some(
        (like) =>
            String(like.userId ?? like.user?.id) === String(user.id)
    );

    // Like or unlike a post.
    async function toggleLike() {

        if (!user.id || busy) return;

        setBusy(true);
        setError("");
        setSuccess("");

        try {

            if (liked) {

                await apiRequest(
                    `/api/posts/${postId}/likes`,
                    { method: "DELETE" }
                );

            } else {

                await apiRequest(`/api/posts/${postId}/likes`, {
                    method: "POST",
                    body: JSON.stringify({
                        userId: user.id
                    })
                });
            }

            await loadInteractions();

        } catch (err) {
            setError(err.message);

        } finally {
            setBusy(false);
        }
    }

    // Add a comment.
    async function addComment(event) {

        event.preventDefault();

        if (!user.id || !content.trim() || busy) return;

        setBusy(true);
        setError("");
        setSuccess("");

        try {

            await apiRequest(`/api/posts/${postId}/comments`, {
                method: "POST",
                body: JSON.stringify({
                    userId: user.id,
                    content: content.trim()
                })
            });

            setContent("");
            await loadInteractions();

        } catch (err) {
            setError(err.message);

        } finally {
            setBusy(false);
        }
    }

    // Delete a comment.
    async function deleteComment(commentId) {

        if (!user.id || busy) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete this comment?"
        );

        if (!confirmed) return;

        setBusy(true);
        setError("");
        setSuccess("");

        try {

            await apiRequest(
                `/api/comments/${commentId}`,
                { method: "DELETE" }
            );

            await loadInteractions();

        } catch (err) {
            setError(err.message);

        } finally {
            setBusy(false);
        }
    }

    // Open the report form for a post or comment.
    function openReportForm(type, id) {

        setReportTarget({ type, id });
        setReportReason("");
        setError("");
        setSuccess("");
    }

    // Submit a report.
    async function submitReport(event) {

        event.preventDefault();

        if (!reportTarget || !reportReason.trim() || busy) return;

        setBusy(true);
        setError("");
        setSuccess("");

        try {

            const endpoint =
                reportTarget.type === "post"
                    ? `/api/reports/posts/${reportTarget.id}`
                    : `/api/reports/comments/${reportTarget.id}`;

            await apiRequest(endpoint, {
                method: "POST",
                body: JSON.stringify({
                    reason: reportReason.trim()
                })
            });

            setReportTarget(null);
            setReportReason("");
            setSuccess("Report submitted successfully.");

        } catch (err) {
            setError(err.message);

        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="post-interactions">

            {/* Post interaction actions */}
            <div className="interaction-actions">

                <button
                    type="button"
                    onClick={toggleLike}
                    disabled={busy || !user.id}
                >
                    {liked ? "Unlike" : "Like"} · {likes.length}
                </button>

                <span>{comments.length} comments</span>

                <button
                    type="button"
                    onClick={() => openReportForm("post", postId)}
                    disabled={busy || !user.id}
                >
                    Report Post
                </button>

            </div>

            {/* Display comments */}
            {comments.map((comment) => {

                const isOwner =
                    user.id != null &&
                    String(comment.userId ?? comment.user?.id) ===
                    String(user.id);

                return (
                    <div key={comment.id} className="comment-row">

                        <p className="feed-comment">
                            {comment.content}
                        </p>

                        {isOwner ? (
                            <button
                                type="button"
                                className="delete-comment-btn"
                                onClick={() => deleteComment(comment.id)}
                                disabled={busy}
                            >
                                Delete
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={() =>
                                    openReportForm("comment", comment.id)
                                }
                                disabled={busy}
                            >
                                Report
                            </button>
                        )}

                    </div>
                );
            })}

            {/* Comment form */}
            <form
                className="comment-form"
                onSubmit={addComment}
            >

                <input
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write a comment..."
                    maxLength={1000}
                    required
                />

                <button
                    type="submit"
                    disabled={busy || !content.trim() || !user.id}
                >
                    Comment
                </button>

            </form>

            {/* Report form */}
            {reportTarget && (
                <form
                    className="report-form"
                    onSubmit={submitReport}
                >

                    <h4>
                        Report {reportTarget.type}
                    </h4>

                    <textarea
                        value={reportReason}
                        onChange={(e) => setReportReason(e.target.value)}
                        placeholder="Explain why you are reporting this content..."
                        minLength={5}
                        maxLength={500}
                        required
                    />

                    <div className="report-actions">

                        <button
                            type="submit"
                            disabled={busy || reportReason.trim().length < 5}
                        >
                            Submit Report
                        </button>

                        <button
                            type="button"
                            onClick={() => setReportTarget(null)}
                            disabled={busy}
                        >
                            Cancel
                        </button>

                    </div>

                </form>
            )}

            {error && (
                <p role="alert">{error}</p>
            )}

            {success && (
                <p role="status">{success}</p>
            )}

        </div>
    );
}

export default PostInteractions;
