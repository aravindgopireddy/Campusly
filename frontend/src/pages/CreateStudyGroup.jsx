
import { useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";

function CreateStudyGroup() {
    const [groupName, setGroupName] = useState("");
    const [description, setDescription] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        setError("");

        // Check whether a student is logged in.
        const user = JSON.parse(
            localStorage.getItem("campuslyUser") || "{}"
        );

        if (!user.id) {
            setError("Please log in first.");
            return;
        }

        if (!groupName.trim()) {
            setError("Group name is required.");
            return;
        }

        setSaving(true);

        try {
            // The backend identifies the creator using the JWT.
            await apiRequest("/api/study-groups", {
                method: "POST",
                body: JSON.stringify({
                    groupName: groupName.trim(),
                    description: description.trim()
                })
            });

            setMessage("Study group created successfully!");
            setGroupName("");
            setDescription("");

        } catch (err) {
            setError(err.message || "Could not create group.");
        } finally {
            setSaving(false);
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
                    <h1>Create Study Group</h1>

                    {message && <p>{message}</p>}
                    {error && <p role="alert">{error}</p>}

                    <form className="profile-form" onSubmit={handleSubmit}>
                        <label>
                            Group Name
                            <input
                                value={groupName}
                                onChange={(e) => setGroupName(e.target.value)}
                                maxLength={100}
                                required
                            />
                        </label>

                        <label>
                            Description
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                maxLength={500}
                                rows={4}
                            />
                        </label>

                        <button type="submit" disabled={saving}>
                            {saving ? "Creating..." : "Create Group"}
                        </button>
                    </form>
                </section>
            </main>
        </div>
    );
}

export default CreateStudyGroup;
