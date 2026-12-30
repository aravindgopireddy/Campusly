
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";

function Profile() {
    const user = JSON.parse(
        localStorage.getItem("campuslyUser") || "{}"
    );

    const [fullName, setFullName] = useState("");
    const [bio, setBio] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [email, setEmail] = useState("");
    const [followerCount, setFollowerCount] = useState(0);
    const [followingCount, setFollowingCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [imageFailed, setImageFailed] = useState(false);

    const userId = user.id;

    // Load profile information and social counts.
    useEffect(() => {
        async function loadProfile() {
            try {
                if (!userId) {
                    throw new Error("Please log in again.");
                }

                const data = await apiRequest(`/api/students/${userId}`);

                setFullName(data.fullName || "");
                setBio(data.bio || "");
                setImageUrl(data.profileImageUrl || "");
                setEmail(data.email || "");
            } catch (err) {
                setError(err.message || "Could not load profile.");
            } finally {
                setLoading(false);
            }
        }

        async function loadSocialCounts() {
            if (!userId) return;

            try {
                const [followers, following] = await Promise.all([
                    apiRequest(`/api/follows/${userId}/followers/count`),
                    apiRequest(`/api/follows/${userId}/following/count`)
                ]);

                setFollowerCount(followers);
                setFollowingCount(following);
            } catch (err) {
                console.error("Could not load social counts:", err);
            }
        }

        loadProfile();
        loadSocialCounts();
    }, [userId]);

    // Save the updated profile.
    async function handleSave(event) {
        event.preventDefault();
        setError("");
        setMessage("");

        try {
            await apiRequest(`/api/students/${userId}`, {
                method: "PUT",
                body: JSON.stringify({
                    fullName: fullName.trim(),
                    bio,
                    profileImageUrl: imageUrl.trim()
                })
            });

            localStorage.setItem(
                "campuslyUser",
                JSON.stringify({
                    ...user,
                    fullName: fullName.trim()
                })
            );

            setImageUrl(imageUrl.trim());
            setMessage("Profile updated successfully!");
        } catch (err) {
            setError(err.message);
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
                    <h1>My Profile</h1>

                    {loading && <p>Loading profile...</p>}
                    {error && <p role="alert">{error}</p>}
                    {message && <p>{message}</p>}

                    {!loading && (
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                gap: "40px",
                                margin: "20px 0",
                                textAlign: "center"
                            }}
                        >
                            <div>
                                <h2>{followerCount}</h2>
                                <p>Followers</p>
                            </div>

                            <div>
                                <h2>{followingCount}</h2>
                                <p>Following</p>
                            </div>
                        </div>
                    )}

                    {!loading && imageUrl.trim() && !imageFailed && (
                        <img
                            src={imageUrl.trim()}
                            alt="Profile"
                            onError={() => setImageFailed(true)}
                            style={{
                                width: "120px",
                                height: "120px",
                                borderRadius: "50%",
                                objectFit: "cover",
                                display: "block",
                                margin: "16px auto"
                            }}
                        />
                    )}

                    {imageFailed && (
                        <p>Image could not be loaded. Try another URL.</p>
                    )}

                    {!loading && email && (
                        <form className="profile-form" onSubmit={handleSave}>
                            <p>Email: {email}</p>

                            <label>
                                Full Name
                                <input
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                            </label>

                            <label>
                                Bio
                                <textarea
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    rows={4}
                                />
                            </label>

                            <label>
                                Profile Image URL
                                <input
                                    type="url"
                                    value={imageUrl}
                                    onChange={(e) => {
                                        setImageUrl(e.target.value);
                                        setImageFailed(false);
                                    }}
                                />
                            </label>

                            <button type="submit">Save Profile</button>
                        </form>
                    )}
                </section>
            </main>
        </div>
    );
}

export default Profile;
