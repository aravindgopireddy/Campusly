
import { Navigate } from "react-router-dom";

// Checks whether the student is logged in
function ProtectedRoute({ children }) {

    // Retrieve the JWT token from browser storage
    const token = localStorage.getItem("campuslyToken");

    // If no token exists, redirect to login
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // If token exists, display the requested page
    return children;
}

export default ProtectedRoute;
