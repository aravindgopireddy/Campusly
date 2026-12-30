
// Base URL of our Spring Boot backend
const API_BASE_URL = "http://localhost:8080";

// Reusable function for sending requests to Campusly
export async function apiRequest(endpoint, options = {}) {

    // Retrieve the saved JWT token
    const token = localStorage.getItem("campuslyToken");

    // Send the request to Spring Boot
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {

        // Keep the original request options
        ...options,

        // Add required headers
        headers: {
            "Content-Type": "application/json",

            // Attach JWT only when a token exists
            ...(token ? {
                Authorization: `Bearer ${token}`
            } : {}),

            // Preserve any custom headers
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
