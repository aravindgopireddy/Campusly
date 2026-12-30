
// Use the deployed backend in production and localhost during development
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

// Reusable function for sending requests to Campusly
export async function apiRequest(endpoint, options = {}) {

    // Retrieve the saved JWT token
    const token = localStorage.getItem("campuslyToken");

    // Send the request to Spring Boot
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,

        headers: {
            "Content-Type": "application/json",

            ...(token ? {
                Authorization: `Bearer ${token}`
            } : {}),

            ...options.headers,
        },
    });

    // Read the backend response
    const data = await response.json().catch(() => null);

    // Handle unsuccessful responses
    if (!response.ok) {
        throw new Error(
            data?.message || data?.error || "Something went wrong!"
        );
    }

    return data;
}
