
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";

// Page for editing an existing study group
function EditStudyGroup() {

    // Get the group ID from the URL
    const { groupId } = useParams();

    // Navigate to another page after updating
    const navigate = useNavigate();

    // Store the group name and description
    const [groupName, setGroupName] = useState("");
    const [description, setDescription] = useState("");

    // Track loading, submitting, and error states
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    // Fetch the existing study group details
    useEffect(() => {

        async function fetchGroup() {
            try {
                setLoading(true);
                setError("");

                // Request the group using its ID
                const group = await apiRequest(`/api/study-groups/${groupId}`);

                // Fill the form with existing values
                setGroupName(group.groupName);
                setDescription(group.description || "");

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchGroup();

    }, [groupId]);

    // Submit the updated group information
    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setSubmitting(true);
            setError("");

            // Send updated details to the backend
            await apiRequest(`/api/study-groups/${groupId}`, {
                method: "PUT",
                body: JSON.stringify({
                    groupName: groupName.trim(),
                    description: description
                })
            });

            // Return to the updated group's details page
            navigate(`/study-groups/${groupId}`);

        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

return (
    <main className="edit-group-page">
        <div className="edit-group-container">

            <div className="edit-group-header">
                <h1>Edit Study Group</h1>
                <p>Update your group's name and description.</p>
            </div>

            {loading && (
                <p className="edit-group-loading">
                    Loading group details...
                </p>
            )}

            {error && (
                <p className="edit-group-error">{error}</p>
            )}

            {!loading && (
                <form className="edit-group-form" onSubmit={handleSubmit}>

                    <div className="edit-group-field">
                        <label>Group Name</label>
                        <input
                            type="text"
                            value={groupName}
                            onChange={(e) => setGroupName(e.target.value)}
                            maxLength={100}
                            required
                        />
                    </div>

                    <div className="edit-group-field">
                        <label>Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            maxLength={500}
                            rows="5"
                        />
                    </div>

                    <div className="edit-group-actions">
                        <button
                            type="submit"
                            className="edit-group-save"
                            disabled={submitting}
                        >
                            {submitting ? "Saving..." : "Save Changes"}
                        </button>

                        <Link
                            className="edit-group-cancel"
                            to={`/study-groups/${groupId}`}
                        >
                            Cancel
                        </Link>
                    </div>

                </form>
            )}

        </div>
    </main>
);

}

export default EditStudyGroup;
